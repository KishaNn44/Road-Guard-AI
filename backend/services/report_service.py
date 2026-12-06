from datetime import datetime, timedelta

from sqlalchemy.orm import Session

from database.models import Prediction


def get_report_statistics(db: Session):
    predictions = db.query(Prediction).all()
    today = datetime.utcnow().date()
    week_ago = today - timedelta(days=7)

    detections_this_week = sum(
        prediction.created_at.date() >= week_ago
        for prediction in predictions
    )
    detections_this_month = sum(
        prediction.created_at.year == today.year
        and prediction.created_at.month == today.month
        for prediction in predictions
    )
    last_detection = max(
        (prediction.created_at for prediction in predictions),
        default=None,
    )

    return {
        "total_detections": len(predictions),
        "detections_this_week": detections_this_week,
        "detections_this_month": detections_this_month,
        "last_detection": last_detection,
    }
