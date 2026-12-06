from pydantic import BaseModel


class AnalyticsResponse(BaseModel):
    images_processed: int
    potholes: int
    road_cracks: int
    waterlogging: int
    average_confidence: float
    processing_time: float