from fastapi import APIRouter, HTTPException
from app.database.supabase import get_supabase
import os

router = APIRouter()


def _db():
    try:
        return get_supabase()
    except ValueError as e:
        raise HTTPException(status_code=503, detail=str(e))


@router.get("/status")
def admin_status():
    db = _db()
    report = {"tables": {}}

    tables = [
        "users",
        "institutions",
        "credentials",
        "verifications",
        "shares",
        "wallet_keystore",
        "issuance_campaigns",
        "issued_credentials",
        "upload_logs",
        "invitations",
        "saved_candidates",
    ]

    for table in tables:
        try:
            r = db.table(table).select("id").limit(1).execute()
            report["tables"][table] = {
                "exists": True,
                "accessible": True,
                "row_count": len(r.data) if r.data else 0,
            }
        except Exception:
            report["tables"][table] = {
                "exists": False,
                "accessible": False,
            }

    report["missing_tables"] = [
        t for t, info in report["tables"].items() if not info["exists"]
    ]
    report["sql_file"] = "migration_v2.sql"
    report["instructions"] = (
        "Some tables are missing. Open your Supabase dashboard, "
        "go to SQL Editor, open backend/migration_v2.sql, and run it."
    )

    return {"success": True, "data": report}


@router.get("/sql")
def get_migration_sql():
    path = os.path.join(os.path.dirname(__file__), "../../migration_v2.sql")
    if os.path.exists(path):
        with open(path) as f:
            content = f.read()
            return {"success": True, "sql": content}
    path = os.path.join(os.path.dirname(__file__), "../migration_v2.sql")
    if os.path.exists(path):
        with open(path) as f:
            content = f.read()
            return {"success": True, "sql": content}
    raise HTTPException(status_code=404, detail="migration_v2.sql not found")
