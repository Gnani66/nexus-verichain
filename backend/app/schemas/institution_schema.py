from pydantic import BaseModel
from typing import Optional


class InstitutionCreate(BaseModel):
    institution_name: str
    website: str
    official_email: str
    institution_type: str
    wallet_address: str
    proof_url: Optional[str] = ""
