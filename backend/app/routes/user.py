from fastapi import APIRouter, HTTPException
from app.database.supabase import get_supabase
from app.schemas.user_schema import UserCreate, ActivateUser
from app.utils.id_generator import generate_vcn_id
from app.utils.token_generator import generate_token
from app.auth.jwt_handler import hash_password

router = APIRouter()


def _db():
    try:
        return get_supabase()
    except ValueError as e:
        raise HTTPException(status_code=503, detail=str(e))


@router.post("/create")
def create_user(user: UserCreate):
    existing = _db().table("users").select("*").eq("email", user.email).execute()
    if existing.data:
        return {"message": "User already exists", "data": existing.data[0]}

    vcn_id = generate_vcn_id()
    result = (
        _db()
        .table("users")
        .insert(
            {
                "name": user.name,
                "email": user.email,
                "role": user.role,
                "verichain_id": vcn_id,
                "status": "pending",
            }
        )
        .execute()
    )

    return {"success": True, "data": result.data[0]}


@router.get("/search")
def search_user(email: str):
    user = _db().table("users").select("*").eq("email", email).execute()
    if not user.data:
        raise HTTPException(status_code=404, detail="User not found")
    return {"success": True, "data": user.data[0]}


@router.post("/invite/{user_id}")
def invite_user(user_id: str):
    user = _db().table("users").select("*").eq("id", user_id).execute()
    if not user.data:
        raise HTTPException(status_code=404, detail="User not found")

    token = generate_token()
    _db().table("invitations").insert(
        {"user_id": user_id, "token": token, "status": "pending"}
    ).execute()

    _db().table("users").update({"is_invited": True}).eq(
        "id", user_id
    ).execute()

    return {"message": "Invitation generated", "token": token}


@router.post("/activate/{token}")
def activate_user(token: str, body: ActivateUser):
    invite = (
        _db().table("invitations").select("*").eq("token", token).eq("status", "pending").execute()
    )
    if not invite.data:
        raise HTTPException(status_code=404, detail="Invalid or expired invitation token")

    invite_data = invite.data[0]
    user_id = invite_data["user_id"]

    _db().table("invitations").update({"status": "accepted"}).eq(
        "id", invite_data["id"]
    ).execute()

    hashed = hash_password(body.password)
    update_data = {"status": "active", "hashed_password": hashed}
    if body.name:
        update_data["name"] = body.name

    try:
        _db().table("users").update(update_data).eq("id", user_id).execute()
    except Exception:
        update_data.pop("hashed_password", None)
        _db().table("users").update(update_data).eq("id", user_id).execute()

    user = _db().table("users").select("*").eq("id", user_id).execute()
    return {"success": True, "message": "Account activated", "data": user.data[0]}
