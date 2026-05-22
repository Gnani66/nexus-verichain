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


class LogRequest(BaseModel):
    credential_id: str
    candidate_id: str = ""
    wallet: str = ""
    status: str = "verified"


class SaveCandidateRequest(BaseModel):
    wallet: str
    candidate_id: str


@router.get("/share/{token}")
def get_share_token(token: str):
    from datetime import datetime, timezone
    try:
        data = _db().table("shares").select("*, credentials(*)").eq("id", token).execute()
    except Exception:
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
    cred = None
    if "credentials" in share and share["credentials"]:
        cred = share["credentials"]
    else:
        try:
            c = _db().table("credentials").select("*").eq("id", share.get("credential_id", "")).execute()
            if c.data:
                cred = c.data[0]
        except Exception:
            pass
    owner = {}
    if cred and cred.get("owner_id"):
        try:
            u = _db().table("users").select("name,email,verichain_id,wallet_address").eq("wallet_address", cred["owner_id"]).execute()
            if u.data:
                owner = u.data[0]
        except Exception:
            pass
    return {
        "success": True,
        "credential": cred,
        "owner": owner,
        "share": share,
    }


@router.post("/log")
def create_log(body: LogRequest):
    try:
        _db().table("verifications").insert({
            "credential_id": body.credential_id,
            "verifier_id": body.wallet or body.candidate_id,
        }).execute()
    except Exception as e:
        try:
            _db().table("verification_logs").insert({
                "credential_id": body.credential_id,
                "candidate_id": body.candidate_id,
                "employer_wallet": body.wallet,
                "status": body.status,
            }).execute()
        except Exception:
            raise HTTPException(status_code=500, detail=str(e))
    create_event(
        credential_id=body.credential_id,
        event_type="VERIFIED",
        actor=body.wallet or body.candidate_id,
        details=f"Verified by employer - status: {body.status}",
    )
    return {"success": True}


@router.post("/save")
def save_candidate(body: SaveCandidateRequest):
    try:
        _db().table("saved_candidates").insert({
            "employer_wallet": body.wallet,
            "candidate_id": body.candidate_id,
        }).execute()
    except Exception:
        try:
            _db().table("users").update({"status": "saved"}).eq("id", body.candidate_id).execute()
        except Exception:
            pass
    return {"success": True}


@router.get("/stats")
def verification_stats(wallet: str = ""):
    total_v = 0
    total_saved = 0
    recent = []
    try:
        v = _db().table("verifications").select("id").execute()
        total_v = len(v.data) if v.data else 0
    except Exception:
        pass
    try:
        s = _db().table("saved_candidates").select("id").execute()
        total_saved = len(s.data) if s.data else 0
    except Exception:
        pass
    try:
        r = _db().table("verifications").select("*").limit(5).execute()
        recent = r.data or []
    except Exception:
        pass
    return {
        "success": True,
        "data": {
            "total_verifications": total_v,
            "saved_candidates": total_saved,
            "recent_verifications": recent,
        },
    }


@router.get("/logs")
def verification_logs(wallet: str = ""):
    try:
        data = _db().table("verifications").select("*").limit(50).execute()
        return {"success": True, "data": data.data or []}
    except Exception:
        try:
            data = _db().table("verification_logs").select("*").limit(50).execute()
            return {"success": True, "data": data.data or []}
        except Exception as e:
            raise HTTPException(status_code=500, detail=str(e))


@router.get("/candidates")
def list_candidates(wallet: str = ""):
    try:
        q = _db().table("saved_candidates").select("*")
        if wallet:
            q = q.eq("employer_wallet", wallet)
        data = q.limit(50).execute()
        return {"success": True, "data": data.data or []}
    except Exception:
        return {"success": True, "data": []}


@router.delete("/candidate/{candidate_id}")
def remove_candidate(candidate_id: str):
    try:
        _db().table("saved_candidates").delete().eq("id", candidate_id).execute()
    except Exception:
        pass
    return {"success": True}
