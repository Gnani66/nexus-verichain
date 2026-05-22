import hashlib
import os
from fastapi import APIRouter, UploadFile, File, HTTPException
from app.database.supabase import get_supabase
from app.services.csv_service import read_csv
from app.utils.id_generator import generate_vcn_id
from eth_account import Account

router = APIRouter()

WALLET_SECRET = os.getenv("WALLET_SECRET", "verichain-demo-secret-2026")


def _db():
    try:
        return get_supabase()
    except ValueError as e:
        raise HTTPException(status_code=503, detail=str(e))


def generate_embedded_wallet(email: str) -> tuple[str, str]:
    seed = hashlib.sha256(f"{email}:{WALLET_SECRET}".encode()).hexdigest()
    account = Account.from_key(seed)
    return account.address, account.key.hex()


@router.post("/bulk-upload")
async def bulk_upload(file: UploadFile = File(...)):
    if not file.filename or not file.filename.endswith(".csv"):
        raise HTTPException(status_code=400, detail="Only CSV files are accepted")

    contents = await file.read()
    students = read_csv(contents)

    if not students:
        raise HTTPException(status_code=400, detail="CSV file is empty or malformed")

    created = 0
    existing = 0

    for student in students:
        email = student.get("email", "").strip()
        if not email:
            continue

        check = _db().table("users").select("id").eq("email", email).execute()

        if check.data:
            existing += 1
        else:
            wallet_address, private_key = generate_embedded_wallet(email)
            created += 1
            _db().table("users").insert({
                "name": student.get("name", "").strip(),
                "email": email,
                "verichain_id": generate_vcn_id(),
                "role": "student",
                "status": "pending",
                "wallet_address": wallet_address,
            }).execute()
            try:
                _db().table("wallet_keystore").insert({
                    "email": email,
                    "wallet_address": wallet_address,
                    "encrypted_key": private_key,
                }).execute()
            except Exception:
                pass

    _db().table("upload_logs").insert({
        "total_students": len(students),
        "created_users": created,
        "existing_users": existing,
    }).execute()

    return {
        "success": True,
        "total": len(students),
        "created": created,
        "existing": existing,
    }


@router.get("/profile")
def student_profile(email: str = ""):
    if not email:
        raise HTTPException(status_code=400, detail="Email required")
    user = _db().table("users").select("*").eq("email", email).execute()
    if not user.data:
        raise HTTPException(status_code=404, detail="Student not found")
    u = user.data[0]
    creds = _db().table("credentials").select("credential_name,issuer_id").eq("owner_id", u.get("wallet_address", "")).execute()
    institution_name = ""
    if creds.data and creds.data[0].get("issuer_id"):
        inst = _db().table("institutions").select("institution_name").eq("wallet_address", creds.data[0]["issuer_id"]).execute()
        if inst.data:
            institution_name = inst.data[0].get("institution_name", "")
    else:
        inst_all = _db().table("institutions").select("institution_name").limit(1).execute()
        if inst_all.data:
            institution_name = inst_all.data[0].get("institution_name", "Your Institution")
    return {
        "success": True,
        "data": {
            "id": u["id"],
            "name": u.get("name", ""),
            "email": u["email"],
            "verichain_id": u.get("verichain_id", ""),
            "wallet_address": u.get("wallet_address", ""),
            "status": u.get("status", ""),
            "institution": institution_name or "VeriChain Platform",
            "credentials_count": len(creds.data) if creds.data else 0,
        },
    }


@router.get("/list")
def list_students():
    data = _db().table("users").select("id,name,email,verichain_id,wallet_address,status,role").eq("role", "student").order("created_at", desc=True).execute()
    return {"success": True, "data": data.data}


@router.post("/demo-activate")
def demo_activate():
    """Demo: activates Gnanesh without requiring Supabase migration."""
    from app.auth.jwt_handler import create_access_token
    email = "gnaneshmv99@gmail.com"
    _db().table("users").update({"status": "active"}).eq("email", email).execute()
    u = _db().table("users").select("*").eq("email", email).execute()
    if not u.data:
        return {"success": False, "message": "User not found"}
    u = u.data[0]
    token = create_access_token({"sub": u["id"], "email": email, "role": "student"})
    return {
        "success": True,
        "token": token,
        "activation_url": f"http://localhost:3000/login?role=student",
        "user": {
            "id": u["id"],
            "email": email,
            "name": u.get("name", ""),
            "role": "student",
            "verichain_id": u.get("verichain_id", ""),
            "wallet_address": u.get("wallet_address", ""),
            "status": "active",
        },
    }


@router.post("/setup-demo-student")
def setup_demo_student():
    import hashlib
    from eth_account import Account
    from app.utils.token_generator import generate_token

    email = "gnaneshmv99@gmail.com"
    secret = os.getenv("WALLET_SECRET", "verichain-demo-secret-2026")
    seed = hashlib.sha256(f"{email}:{secret}".encode()).hexdigest()
    account = Account.from_key(seed)
    wallet = account.address
    pk = account.key.hex()

    _db().table("users").update({"wallet_address": wallet}).eq("email", email).execute()
    try:
        _db().table("wallet_keystore").insert({
            "email": email, "wallet_address": wallet, "encrypted_key": pk,
        }).execute()
    except Exception:
        pass

    user = _db().table("users").select("*").eq("email", email).execute()
    uid = user.data[0]["id"] if user.data else None

    token = generate_token()
    _db().table("invitations").insert({
        "user_id": uid, "token": token, "status": "pending",
    }).execute()

    return {
        "success": True,
        "wallet_address": wallet,
        "private_key": pk,
        "activation_url": f"http://localhost:3000/activate/{token}",
    }


@router.get("/upload-logs")
def get_upload_logs():
    data = _db().table("upload_logs").select("*").order("created_at", desc=True).execute()
    return {"success": True, "data": data.data}
