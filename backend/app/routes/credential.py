from typing import List, Optional
from fastapi import APIRouter, UploadFile, File, HTTPException, Body
from pydantic import BaseModel
from app.database.supabase import get_supabase
from app.services.ipfs_service import upload_file_to_ipfs, upload_json_to_ipfs
from app.services.metadata_service import generate_metadata
from app.services.certificate_renderer import render_certificate
from app.services.audit_service import create_event
from app.utils.id_generator import generate_vcn_id
import os


class RecordIssuance(BaseModel):
    credential_id: str
    credential_name: str
    owner_id: str
    metadata_cid: str
    tx_hash: str
    status: str = "issued"
    certificate_cid: str = ""
    class Config:
        extra = "ignore"


class BatchPrepareRequest(BaseModel):
    credential_name: str
    student_ids: List[str]
    template_url: Optional[str] = ""
    signature_url: Optional[str] = ""
    issuer_name: Optional[str] = ""

    class Config:
        extra = "ignore"

router = APIRouter()


def _db():
    try:
        return get_supabase()
    except ValueError as e:
        raise HTTPException(status_code=503, detail=str(e))


@router.post("/upload")
async def upload_credential(file: UploadFile = File(...)):
    if not file.filename:
        raise HTTPException(status_code=400, detail="No file provided")

    contents = await file.read()
    tmp_path = f"uploads/{file.filename}"
    os.makedirs("uploads", exist_ok=True)
    with open(tmp_path, "wb") as f:
        f.write(contents)

    certificate = upload_file_to_ipfs(tmp_path)
    certificate_cid = certificate["IpfsHash"]

    meta = generate_metadata(
        student="Student",
        credential="Credential",
        issuer="Institution",
        certificate_cid=certificate_cid,
    )

    metadata = upload_json_to_ipfs(meta)
    metadata_cid = metadata["IpfsHash"]

    _db().table("credentials").insert({
        "certificate_cid": certificate_cid,
        "metadata_cid": metadata_cid,
        "status": "issued",
    }).execute()

    return {
        "certificate": certificate_cid,
        "metadata": metadata_cid,
    }


@router.post("/record")
def record_issuance(body: RecordIssuance):
    _db().table("credentials").insert({
        "id": body.credential_id,
        "credential_name": body.credential_name,
        "owner_id": body.owner_id,
        "metadata_cid": body.metadata_cid,
        "tx_hash": body.tx_hash,
        "status": body.status,
        "certificate_cid": body.certificate_cid,
    }).execute()
    create_event(
        credential_id=body.credential_id,
        event_type="ISSUED",
        actor=body.owner_id,
        details=f"Credential '{body.credential_name}' issued",
        tx_hash=body.tx_hash,
    )
    return {"success": True}


@router.get("/all")
def all_credentials():
    data = _db().table("credentials").select("*").limit(50).execute()
    return {"success": True, "data": data.data or []}


@router.get("/student-list")
def student_credentials(wallet: str = ""):
    if not wallet:
        raise HTTPException(status_code=400, detail="Wallet address required")
    data = _db().table("credentials").select("*").eq("owner_id", wallet).execute()
    return {"success": True, "data": data.data or []}


@router.get("/search")
def search_credential(credential_id: str = "", id: str = ""):
    lookup = credential_id or id
    if not lookup:
        raise HTTPException(status_code=400, detail="Provide credential_id or id")
    data = _db().table("credentials").select("*").eq("id", lookup).execute()
    if not data.data:
        raise HTTPException(status_code=404, detail="Credential not found")
    return {"success": True, "data": data.data[0]}


@router.post("/batch-prepare")
def batch_prepare(body: BatchPrepareRequest):
    upload_dir = os.path.join(os.path.dirname(__file__), "../../uploads")
    template_path = os.path.join(upload_dir, os.path.basename(body.template_url)) if body.template_url else ""
    signature_path = os.path.join(upload_dir, os.path.basename(body.signature_url)) if body.signature_url else ""
    has_template = body.template_url and os.path.exists(template_path)

    issuer_name = body.issuer_name or "VeriChain Institution"

    items = []
    for student_id in body.student_ids:
        student = _db().table("users").select("id,name,email,verichain_id,wallet_address").eq("id", student_id).execute()
        if not student.data:
            continue
        s = student.data[0]
        name = s.get("name", "Student")
        vcn_id = s.get("verichain_id", "")
        wallet = s.get("wallet_address", "")
        cid_str = generate_vcn_id()
        cred_id = f"CRED-{cid_str.split('-')[-1]}-{student_id[:8]}"

        # Render certificate if template exists
        cert_cid = ""
        if has_template:
            rendered = render_certificate(
                template_path=template_path,
                signature_path=signature_path,
                student_name=name,
                credential_name=body.credential_name,
                issuer_name=issuer_name,
            )
            cert_resp = upload_file_to_ipfs(rendered)
            cert_cid = cert_resp.get("IpfsHash", "")

        meta = generate_metadata(
            student=name,
            credential=body.credential_name,
            issuer=issuer_name,
            certificate_cid=cert_cid or "pending",
            verichain_id=vcn_id,
            wallet_address=wallet,
        )
        meta_resp = upload_json_to_ipfs(meta)
        metadata_cid = meta_resp.get("IpfsHash", "")

        items.append({
            "student_id": s["id"],
            "name": name,
            "verichain_id": vcn_id,
            "wallet_address": wallet,
            "credential_id": cred_id,
            "credential_name": body.credential_name,
            "metadata_cid": metadata_cid,
            "certificate_cid": cert_cid,
        })
    return {"success": True, "data": items}
