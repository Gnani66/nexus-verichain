from fastapi import APIRouter, HTTPException
from app.database.supabase import get_supabase

router = APIRouter()


def _db():
    try:
        return get_supabase()
    except ValueError as e:
        raise HTTPException(status_code=503, detail=str(e))


@router.get("/all")
def get_all_audit_events():
    try:
        r = (
            _db()
            .table("audit_events")
            .select("*")
            .order("created_at", desc=True)
            .limit(100)
            .execute()
        )
        return {"success": True, "data": r.data or []}
    except Exception:
        return {"success": True, "data": []}


@router.get("/{credential_id}")
def get_audit_events(credential_id: str):
    try:
        r = (
            _db()
            .table("audit_events")
            .select("*")
            .eq("credential_id", credential_id)
            .order("created_at", desc=False)
            .execute()
        )
        return {"success": True, "data": r.data or []}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/actor/{actor}")
def get_audit_events_by_actor(actor: str):
    try:
        r = (
            _db()
            .table("audit_events")
            .select("*")
            .eq("actor", actor)
            .order("created_at", desc=True)
            .limit(50)
            .execute()
        )
        return {"success": True, "data": r.data or []}
    except Exception:
        return {"success": True, "data": []}
