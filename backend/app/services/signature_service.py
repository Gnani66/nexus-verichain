import os
from uuid import uuid4
from app.services.template_service import UPLOAD_DIR


def save_signature(file_bytes: bytes, filename: str) -> str:
    ext = filename.rsplit(".", 1)[-1].lower() if "." in filename else "png"
    name = f"sig_{uuid4().hex}.{ext}"
    path = os.path.join(UPLOAD_DIR, name)
    with open(path, "wb") as f:
        f.write(file_bytes)
    return f"/uploads/{name}"
