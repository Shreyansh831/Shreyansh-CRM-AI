from sqlalchemy import Column, Integer, String, Text, DateTime
from datetime import datetime

from database import Base


class Interaction(Base):

    __tablename__ = "interactions"

    id = Column(Integer, primary_key=True, index=True)

    hcp_name = Column(String)

    specialty = Column(String)

    notes = Column(Text)

    ai_summary = Column(Text)

    follow_up = Column(Text)

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )