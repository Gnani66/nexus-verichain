from pydantic import BaseModel
from typing import Optional


class UserCreate(BaseModel):
    name: str
    email: str
    role: str = "student"


class UserResponse(BaseModel):
    verichain_id: str
    email: str


class ActivateUser(BaseModel):
    password: str
    name: Optional[str] = None
