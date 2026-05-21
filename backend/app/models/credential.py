from sqlalchemy import Column, String, DateTime
from sqlalchemy.sql import func
from app.database.connection import Base
import uuid


class Credential(Base):
    __tablename__ = "credentials"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    credential_name = Column(String)
    issuer_id = Column(String)
    owner_id = Column(String)
    ipfs_cid = Column(String)
    blockchain_hash = Column(String)
    status = Column(String, default="active")
    issue_date = Column(DateTime(timezone=True), server_default=func.now())
    expiry_date = Column(DateTime(timezone=True), nullable=True)
