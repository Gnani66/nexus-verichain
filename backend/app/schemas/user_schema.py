from pydantic import BaseModel


class UserCreate(BaseModel):
    email: str
    wallet_address: str
    role: str
