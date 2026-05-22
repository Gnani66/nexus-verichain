from fastapi import APIRouter, HTTPException
from postgrest.exceptions import APIError
from app.database.supabase import get_supabase
from app.schemas.institution_schema import InstitutionCreate
from app.services.trust_service import run_trust_engine

router = APIRouter()


def _db():
    try:
        return get_supabase()
    except ValueError as e:
        raise HTTPException(status_code=503, detail=str(e))


def _update_status(institution_id: str, status: str):
    try:
        result = (
            _db()
            .table("institutions")
            .update({"status": status})
            .eq("id", institution_id)
            .execute()
        )
    except APIError as e:
        if "invalid input syntax for type uuid" in str(e):
            raise HTTPException(status_code=404, detail="Institution not found")
        raise HTTPException(status_code=500, detail=str(e))

    if not result.data:
        raise HTTPException(status_code=404, detail="Institution not found")

    return result.data[0]


@router.post("/register")
def register_institution(institution: InstitutionCreate):
    existing = (
        _db()
        .table("institutions")
        .select("id, status")
        .eq("wallet_address", institution.wallet_address)
        .execute()
    )
    if existing.data:
        raise HTTPException(
            status_code=409,
            detail="An institution with this wallet address is already registered",
        )

    trust = run_trust_engine(institution.website, institution.official_email)

    data = (
        _db()
        .table("institutions")
        .insert({
            "institution_name": institution.institution_name,
            "website": institution.website,
            "official_email": institution.official_email,
            "wallet_address": institution.wallet_address,
            "institution_type": institution.institution_type,
            "proof_url": institution.proof_url,
            "trust_score": trust["score"],
            "website_valid": trust["website_valid"],
            "domain_match": trust["domain_match"],
            "status": "pending",
        })
        .execute()
    )

    return {
        "success": True,
        "message": "Institution registration submitted for review",
        "trust": trust,
        "data": data.data[0] if data.data else None,
    }


@router.get("/")
def list_institutions():
    data = _db().table("institutions").select("*").execute()
    return {"success": True, "data": data.data}


@router.get("/pending")
def get_pending_institutions():
    data = (
        _db()
        .table("institutions")
        .select("*")
        .eq("status", "pending")
        .execute()
    )
    return {"success": True, "data": data.data}


@router.get("/approved")
def get_approved_institutions():
    data = (
        _db()
        .table("institutions")
        .select("*")
        .eq("status", "approved")
        .execute()
    )
    return {"success": True, "data": data.data}


@router.get("/stats")
def institution_stats():
    try:
        students = _db().table("users").select("id").eq("role", "student").execute()
        creds = _db().table("credentials").select("id").execute()
        recent_data = _db().table("credentials").select("*").limit(5).execute()
        return {
            "success": True,
            "data": {
                "total_students": len(students.data) if students.data else 0,
                "total_credentials": len(creds.data) if creds.data else 0,
                "recent_credentials": recent_data.data or [],
            },
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.patch("/approve/{institution_id}")
def approve_institution(institution_id: str):
    record = _update_status(institution_id, "approved")
    return {
        "success": True,
        "message": "Institution approved",
        "data": record,
    }


@router.patch("/reject/{institution_id}")
def reject_institution(institution_id: str):
    record = _update_status(institution_id, "rejected")
    return {
        "success": True,
        "message": "Institution rejected",
        "data": record,
    }
