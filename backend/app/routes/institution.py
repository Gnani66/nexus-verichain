from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional
from postgrest.exceptions import APIError
from app.database.supabase import get_supabase

router = APIRouter()


class InstitutionCreate(BaseModel):
    institution_name: str
    website: str
    wallet_address: str
    institution_type: str
    proof_url: Optional[str] = ""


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

    data = (
        _db()
        .table("institutions")
        .insert({
            "institution_name": institution.institution_name,
            "website": institution.website,
            "wallet_address": institution.wallet_address,
            "institution_type": institution.institution_type,
            "proof_url": institution.proof_url,
            "status": "pending",
        })
        .execute()
    )

    return {
        "success": True,
        "message": "Institution registration submitted for review",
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
