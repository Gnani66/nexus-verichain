from sqlalchemy import Column, String, DateTime
from sqlalchemy.sql import func
from app.database.connection import Base
import uuid


class Verification(Base):
    __tablename__ = "verifications"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    verifier_id = Column(String)
    credential_id = Column(String)
    timestamp = Column(DateTime(timezone=True), server_default=func.now())
