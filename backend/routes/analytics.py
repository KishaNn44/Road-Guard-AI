from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func

from datetime import datetime, timedelta

from database.database import get_db
from database.models import Prediction

from services.analytics_service import get_dashboard_statistics


router = APIRouter(
    prefix="/analytics",
    tags=["Analytics"]
)


# ---------------------------------
# Dashboard Statistics
# ---------------------------------
@router.get("/")
def analytics(
    db: Session = Depends(get_db)
):
    return get_dashboard_statistics(db)



# ---------------------------------
# Weekly Detection Trend
# ---------------------------------
@router.get("/trend")
def detection_trend(
    db: Session = Depends(get_db)
):

    today = datetime.utcnow()

    last_7_days = []


    for i in range(6, -1, -1):

        day = today - timedelta(days=i)


        count = (
            db.query(Prediction)
            .filter(
                func.date(Prediction.created_at)
                == day.date()
            )
            .count()
        )


        last_7_days.append(
            {
                "day": day.strftime("%a"),
                "detections": count
            }
        )


    return last_7_days