import uuid
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.database.supabase import get_supabase
from app.services.audit_service import create_event

router = APIRouter()


def _db():
    try:
        return get_supabase()
    except ValueError as e:
        raise HTTPException(status_code=503, detail=str(e))


class CreateShareRequest(BaseModel):
    credential_id: str
    expires_in_hours: int = 24


@router.post("/create")
def create_share(body: CreateShareRequest):
    from datetime import datetime, timedelta, timezone
    share_id = str(uuid.uuid4())
    expires_at = datetime.now(timezone.utc) + timedelta(hours=body.expires_in_hours)
    try:
        _db().table("shares").insert({
            "id": share_id,
            "credential_id": body.credential_id,
            "expires_at": expires_at.isoformat(),
        }).execute()
    except Exception:
        _db().table("shares").insert({
            "id": share_id,
            "credential_id": body.credential_id,
        }).execute()
    create_event(
        credential_id=body.credential_id,
        event_type="SHARED",
        actor="",
        details=f"Credential shared with {body.expires_in_hours}h expiry",
    )
    return {
        "success": True,
        "link": f"http://localhost:3000/share/{share_id}",
        "token": share_id,
    }


@router.get("/list")
def list_shares():
    data = _db().table("shares").select("*").limit(20).execute()
    return {"success": True, "data": data.data or []}


@router.get("/{token}")
def get_share(token: str):
    from datetime import datetime, timezone
    try:
        data = _db().table("shares").select("*").eq("id", token).execute()
    except Exception:
        raise HTTPException(status_code=500, detail="Database error")
    if not data.data:
        raise HTTPException(status_code=404, detail="Share link not found")
    share = data.data[0]
    expires = share.get("expires_at")
    if expires:
        try:
            exp = datetime.fromisoformat(expires.replace("Z", "+00:00"))
            if exp < datetime.now(timezone.utc):
                raise HTTPException(status_code=410, detail="Share link has expired")
        except (ValueError, TypeError):
            pass
    try:
        cred = _db().table("credentials").select("*").eq("id", share["credential_id"]).execute()
    except Exception:
        return {"success": True, "data": {"credential_id": share["credential_id"], "note": "Credential data unavailable"}}
    return {"success": True, "data": cred.data[0] if cred.data else None}
