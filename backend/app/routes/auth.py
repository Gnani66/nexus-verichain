from fastapi import APIRouter, HTTPException, Header
from pydantic import BaseModel
from app.database.supabase import get_supabase
from app.auth.jwt_handler import hash_password, verify_password, create_access_token, decode_token

router = APIRouter()


def _db():
    try:
        return get_supabase()
    except ValueError as e:
        raise HTTPException(status_code=503, detail=str(e))


class LoginRequest(BaseModel):
    email: str
    password: str


@router.post("/login")
def login(body: LoginRequest):
    user = _db().table("users").select("*").eq("email", body.email).execute()
    if not user.data:
        raise HTTPException(status_code=401, detail="Invalid email or password")
    u = user.data[0]
    status = u.get("status", "")
    if status == "pending":
        raise HTTPException(status_code=401, detail="Account not activated. Check your email for the activation link.")
    if "hashed_password" in u and u["hashed_password"]:
        if not verify_password(body.password, u["hashed_password"]):
            raise HTTPException(status_code=401, detail="Invalid email or password")
    token = create_access_token({
        "sub": u["id"],
        "email": u["email"],
        "role": u.get("role", "student"),
    })
    return {
        "success": True,
        "token": token,
        "user": {
            "id": u["id"],
            "email": u["email"],
            "name": u.get("name", ""),
            "role": u.get("role", "student"),
            "verichain_id": u.get("verichain_id", ""),
            "wallet_address": u.get("wallet_address", ""),
            "status": status,
        },
    }


@router.post("/register")
def register(body: LoginRequest):
    existing = _db().table("users").select("id").eq("email", body.email).execute()
    if existing.data:
        raise HTTPException(status_code=409, detail="Email already registered")
    from app.utils.id_generator import generate_vcn_id
    from app.routes.student import generate_embedded_wallet
    wallet_address, private_key = generate_embedded_wallet(body.email)
    hashed = hash_password(body.password)
    insert_data = {
        "email": body.email,
        "name": body.email.split("@")[0],
        "role": "student",
        "verichain_id": generate_vcn_id(),
        "wallet_address": wallet_address,
        "status": "active",
    }
    try:
        insert_data["hashed_password"] = hashed
        result = _db().table("users").insert(insert_data).execute()
    except Exception:
        insert_data.pop("hashed_password", None)
        result = _db().table("users").insert(insert_data).execute()
    try:
        _db().table("wallet_keystore").insert({
            "email": body.email,
            "wallet_address": wallet_address,
            "encrypted_key": private_key,
        }).execute()
    except Exception:
        pass
    u = result.data[0]
    token = create_access_token({
        "sub": u["id"],
        "email": u["email"],
        "role": "student",
    })
    return {
        "success": True,
        "token": token,
        "user": {
            "id": u["id"],
            "email": u["email"],
            "name": u.get("name", ""),
            "role": "student",
            "verichain_id": u.get("verichain_id", ""),
            "wallet_address": wallet_address,
            "status": "active",
        },
    }


@router.get("/me")
def me(authorization: str = Header("")):
    if not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="No token")
    token = authorization[7:]
    payload = decode_token(token)
    if not payload:
        raise HTTPException(status_code=401, detail="Invalid token")
    user = _db().table("users").select("*").eq("id", payload["sub"]).execute()
    if not user.data:
        raise HTTPException(status_code=404, detail="User not found")
    u = user.data[0]
    return {
        "success": True,
        "user": {
            "id": u["id"],
            "email": u["email"],
            "name": u.get("name", ""),
            "role": u.get("role", "student"),
            "verichain_id": u.get("verichain_id", ""),
            "wallet_address": u.get("wallet_address", ""),
            "status": u.get("status", ""),
        },
    }
