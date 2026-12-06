from pydantic import BaseModel


class ReportResponse(BaseModel):
    total_reports: int
    total_images: int
    potholes: int
    road_cracks: int
    waterlogging: int
    average_confidence: float