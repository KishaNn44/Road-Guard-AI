import os
import time

from sqlalchemy.orm import Session

from database.crud import create_prediction
from services.detector import detect


def predict_image(
    db: Session,
    image_path: str,
    model_type: str,
    display_name: str,
):
    """
    Prediction Service

    Flow

    Upload Image
        ↓
    YOLO Detection
        ↓
    Save Prediction + Result Image Path to SQLite
        ↓
    Return Prediction
    """

    start_time = time.perf_counter()

    image_name = os.path.basename(display_name)

    # Run YOLO Detection
    detection = detect(image_path, model_type)

    issue = detection["issue"]
    confidence = detection["confidence"]
    severity = detection["severity"]
    location = detection["location"]

    # YOLO labelled image location
    image_url = detection["image_url"]

    processing_time = round(
        time.perf_counter() - start_time,
        4,
    )

    prediction = create_prediction(
        db=db,
        image_name=image_name,
        image_url=image_url,
        issue=issue,
        confidence=confidence,
        severity=severity,
        location=location,
        processing_time=processing_time,
        model_type=model_type,
    )

    return prediction