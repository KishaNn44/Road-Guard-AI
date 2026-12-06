from sqlalchemy import func
from sqlalchemy.orm import Session

from database.models import Prediction


def get_dashboard_statistics(db: Session):
    total_images = db.query(Prediction).count()
    potholes = (
        db.query(Prediction)
        .filter(Prediction.issue == "Pothole")
        .count()
    )
    road_cracks = (
        db.query(Prediction)
        .filter(Prediction.issue.in_(["Crack", "Road Crack"]))
        .count()
    )
    waterlogging = (
        db.query(Prediction)
        .filter(Prediction.issue == "Waterlogging")
        .count()
    )
    accident_flags = (
        db.query(Prediction)
        .filter(Prediction.issue.ilike("%accident%"))
        .count()
    )
    average_confidence = (
        db.query(func.avg(Prediction.confidence))
        .scalar()
    )
    average_processing_time = (
        db.query(func.avg(Prediction.processing_time))
        .scalar()
    )

    return {
        "images_processed": total_images,
        "potholes": potholes,
        "road_cracks": road_cracks,
        "waterlogging": waterlogging,
        "accident_flags": accident_flags,
        "average_confidence": round(average_confidence or 0, 2),
        "processing_time": round(average_processing_time or 0, 4),
    }
