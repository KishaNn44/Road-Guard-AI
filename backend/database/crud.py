from sqlalchemy.orm import Session

from database.models import Prediction


# -----------------------------
# CREATE
# -----------------------------
def create_prediction(
    db: Session,
    image_name: str,
    image_url: str,
    issue: str,
    confidence: float,
    severity: str,
    location: str,
    processing_time: float,
    model_type: str,
):

    prediction = Prediction(
        image_name=image_name,
        image_url=image_url,
        issue=issue,
        confidence=confidence,
        severity=severity,
        location=location,
        processing_time=processing_time,
        model_type=model_type,
    )

    db.add(prediction)
    db.commit()
    db.refresh(prediction)

    return prediction


# -----------------------------
# READ ALL
# -----------------------------
def get_predictions(db: Session):

    return db.query(Prediction).all()


# -----------------------------
# READ ONE
# -----------------------------
def get_prediction(db: Session, prediction_id: int):

    return (
        db.query(Prediction)
        .filter(Prediction.id == prediction_id)
        .first()
    )


# -----------------------------
# DELETE
# -----------------------------
def delete_prediction(db: Session, prediction_id: int):

    prediction = get_prediction(db, prediction_id)

    if prediction:

        db.delete(prediction)
        db.commit()

    return prediction