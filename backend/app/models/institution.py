from sqlalchemy import Column, String, Boolean
from app.database.connection import Base
import uuid


class Institution(Base):
    __tablename__ = "institutions"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    institution_name = Column(String)
    website = Column(String)
    wallet_address = Column(String, unique=True)
    institution_type = Column(String)
    proof_url = Column(String)
    status = Column(String, default="pending")
