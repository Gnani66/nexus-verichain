from pydantic import BaseModel


class InstitutionCreate(BaseModel):
    institution_name: str
    website: str
    institution_type: str
    wallet_address: str
