from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from database.database import get_db
from services.history_service import get_history

router = APIRouter(
    prefix="/history",
    tags=["History"],
)


@router.get("/")
def history(
    db: Session = Depends(get_db),
):
    """
    Return every prediction stored in SQLite.
    """

    history = get_history(db)

    return [
        {
            "id": item.id,
            "image_name": item.image_name,

            # Image path for frontend
            "image_url": item.image_url,

            "issue": item.issue,
            "confidence": item.confidence,
            "severity": item.severity,
            "location": item.location,
            "processing_time": item.processing_time,
            "model_type": item.model_type,
            "created_at": item.created_at,
        }
        for item in history
    ]