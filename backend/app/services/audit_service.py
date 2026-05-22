from app.database.supabase import get_supabase


def create_event(
    credential_id: str,
    event_type: str,
    actor: str,
    details: str,
    tx_hash: str = "",
) -> dict | None:
    try:
        db = get_supabase()
        r = (
            db.table("audit_events")
            .insert({
                "credential_id": credential_id,
                "event_type": event_type,
                "actor": actor,
                "details": details,
                "tx_hash": tx_hash,
            })
            .execute()
        )
        return r.data[0] if r.data else None
    except Exception:
        return None
