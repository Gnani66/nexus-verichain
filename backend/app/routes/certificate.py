from fastapi import APIRouter, UploadFile, File, HTTPException, Form
from app.database.supabase import get_supabase
from app.services.template_service import save_template
from app.services.signature_service import save_signature
from app.services.ipfs_service import upload_file_to_ipfs, upload_json_to_ipfs
from app.services.metadata_service import generate_metadata
import os

router = APIRouter()


def _db():
    try:
        return get_supabase()
    except ValueError as e:
        raise HTTPException(status_code=503, detail=str(e))


@router.post("/upload-template")
async def upload_template(file: UploadFile = File(...)):
    if not file.filename:
        raise HTTPException(status_code=400, detail="No file provided")
    ext = file.filename.rsplit(".", 1)[-1].lower() if "." in file.filename else ""
    if ext not in ("pdf", "png", "jpg", "jpeg"):
        raise HTTPException(status_code=400, detail="Only PDF, PNG, JPG files are accepted")

    contents = await file.read()
    url = save_template(contents, file.filename)
    return {"success": True, "url": url}


@router.post("/upload-signature")
async def upload_signature(file: UploadFile = File(...)):
    if not file.filename:
        raise HTTPException(status_code=400, detail="No file provided")
    ext = file.filename.rsplit(".", 1)[-1].lower() if "." in file.filename else ""
    if ext not in ("png", "jpg", "jpeg"):
        raise HTTPException(status_code=400, detail="Only PNG, JPG files are accepted for signatures")

    contents = await file.read()
    url = save_signature(contents, file.filename)
    return {"success": True, "url": url}


@router.post("/create-campaign")
def create_campaign(
    title: str = Form(...),
    certificate_type: str = Form(...),
    audience_type: str = Form(...),
    template_url: str = Form(""),
    signature_url: str = Form(""),
    field_mapping: str = Form("{}"),
):
    import json
    try:
        mapping = json.loads(field_mapping)
    except json.JSONDecodeError:
        mapping = {}

    data = (
        _db()
        .table("issuance_campaigns")
        .insert({
            "title": title,
            "certificate_type": certificate_type,
            "audience_type": audience_type,
            "template_url": template_url,
            "signature_url": signature_url,
            "field_mapping": mapping,
            "status": "draft",
        })
        .execute()
    )

    return {"success": True, "data": data.data[0] if data.data else None}


@router.get("/campaigns")
def list_campaigns():
    data = _db().table("issuance_campaigns").select("*").order("created_at", desc=True).execute()
    return {"success": True, "data": data.data}


@router.get("/campaign/{campaign_id}")
def get_campaign(campaign_id: str):
    data = _db().table("issuance_campaigns").select("*").eq("id", campaign_id).execute()
    if not data.data:
        raise HTTPException(status_code=404, detail="Campaign not found")
    return {"success": True, "data": data.data[0]}


@router.post("/issue/{campaign_id}")
async def issue_credentials(campaign_id: str, student_ids: list[str] = Form(...)):
    campaign = _db().table("issuance_campaigns").select("*").eq("id", campaign_id).execute()
    if not campaign.data:
        raise HTTPException(status_code=404, detail="Campaign not found")

    campaign_data = campaign.data[0]
    mapping = campaign_data.get("field_mapping", {})

    template_cid = ""
    template_path = campaign_data.get("template_url", "")
    if template_path:
        local_path = template_path.lstrip("/")
        if os.path.exists(local_path):
            resp = upload_file_to_ipfs(local_path)
            template_cid = resp.get("IpfsHash", "")

    issued = 0
    for student_id in student_ids:
        student = _db().table("users").select("*").eq("id", student_id).execute()
        if not student.data:
            continue

        student_data = student.data[0]
        student_name = student_data.get("name", "Student")
        credential_name = mapping.get("NAME", student_name)
        if "{{" not in credential_name:
            credential_name = f"{credential_name} - {campaign_data['title']}"

        meta = generate_metadata(
            student=student_name,
            credential=credential_name,
            issuer=campaign_data.get("title", "Institution"),
            certificate_cid=template_cid or "pending",
        )
        meta_resp = upload_json_to_ipfs(meta)
        metadata_cid = meta_resp.get("IpfsHash", "")

        _db().table("issued_credentials").insert({
            "student_id": student_id,
            "campaign_id": campaign_id,
            "credential_name": campaign_data["title"],
            "certificate_url": campaign_data.get("template_url", ""),
            "certificate_cid": template_cid or "",
            "metadata_cid": metadata_cid or "",
            "status": "issued",
        }).execute()
        issued += 1

    _db().table("issuance_campaigns").update({"status": "issued"}).eq("id", campaign_id).execute()

    return {"success": True, "message": f"{issued} credentials issued", "issued": issued}


@router.get("/issued")
def list_issued():
    data = _db().table("issued_credentials").select("*").order("created_at", desc=True).execute()
    return {"success": True, "data": data.data}
