from pydantic import BaseModel
from datetime import datetime
from typing import Optional


class CredentialCreate(BaseModel):
    credential_name: str
    issuer_id: str
    owner_id: str
    ipfs_cid: Optional[str] = None
    blockchain_hash: Optional[str] = None
    expiry_date: Optional[datetime] = None
