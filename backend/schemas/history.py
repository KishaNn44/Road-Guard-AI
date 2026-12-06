from datetime import datetime

from pydantic import BaseModel


class HistoryItem(BaseModel):
    id: int
    image_name: str
    issue: str
    confidence: float
    severity: str
    location: str
    processing_time: float
    created_at: datetime

    class Config:
        from_attributes = True