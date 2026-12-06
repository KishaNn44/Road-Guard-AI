from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import Float
from sqlalchemy import DateTime
from sqlalchemy import Boolean

from datetime import datetime

from database.database import Base


class Prediction(Base):

    __tablename__ = "predictions"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    image_name = Column(String)

    # YOLO labelled image path
    image_url = Column(String)

    issue = Column(String)

    confidence = Column(Float)

    severity = Column(String)

    location = Column(String)

    processing_time = Column(Float)
    model_type = Column(String, nullable=False, default="road_damage")

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )


class AuthorityAction(Base):
    __tablename__ = "authority_actions"

    id = Column(Integer, primary_key=True, index=True)
    action_type = Column(String, nullable=False)
    location = Column(String, nullable=False)
    notes = Column(String, nullable=True)
    status = Column(String, nullable=False, default="awaiting_review")
    external_dispatch_enabled = Column(Boolean, nullable=False, default=False)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)