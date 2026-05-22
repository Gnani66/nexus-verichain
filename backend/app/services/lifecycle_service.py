from app.database.supabase import get_supabase


def get_credential_lifecycle(credential_id: str) -> list:
    try:
        db = get_supabase()
        r = (
            db.table("audit_events")
            .select("*")
            .eq("credential_id", credential_id)
            .order("created_at", desc=True)
            .execute()
        )
        return r.data or []
    except Exception:
        return []


def get_credential_status(credential_id: str) -> str:
    events = get_credential_lifecycle(credential_id)
    if not events:
        return "unknown"
    if any(e["event_type"] == "REVOKED" for e in events):
        return "revoked"
    if any(e["event_type"] == "VERIFIED" for e in events):
        return "verified"
    if any(e["event_type"] == "SHARED" for e in events):
        return "shared"
    if any(e["event_type"] == "ISSUED" for e in events):
        return "issued"
    return "unknown"
