from datetime import datetime

from pydantic import BaseModel


class PredictionCreate(BaseModel):
    image_name: str
    issue: str
    confidence: float
    severity: str
    location: str
    processing_time: float


class PredictionResponse(PredictionCreate):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True