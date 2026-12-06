from typing import Literal

from fastapi import APIRouter, UploadFile, File, Depends, HTTPException
from sqlalchemy.orm import Session

from database.database import get_db
from services.file_service import save_uploaded_file, save_uploaded_video
from services.prediction_service import predict_image
from services.video_service import predict_video
from services.detector import detect_live_accident_frame

router = APIRouter(
    prefix="/predict",
    tags=["Prediction"]
)


@router.post("/")
def predict(
    file: UploadFile = File(...),
    model_type: Literal["road_damage", "accident"] = "road_damage",
    db: Session = Depends(get_db),
):
    """
    Upload image
        ↓
    Save image
        ↓
    Prediction Service
        ↓
    Save prediction to SQLite
        ↓
    Return prediction
    """

    image_path = save_uploaded_file(file)

    try:
        prediction = predict_image(
            db=db,
            image_path=image_path,
            model_type=model_type,
            display_name=file.filename or "uploaded-image",
        )
    except FileNotFoundError as exc:
        raise HTTPException(status_code=503, detail=str(exc)) from exc

    return {
        "status": "success",
        "message": "Prediction completed successfully.",
        "prediction": {
            "id": prediction.id,
            "image_name": prediction.image_name,
            "image_url": prediction.image_url,
            "issue": prediction.issue,
            "confidence": prediction.confidence,
            "severity": prediction.severity,
            "location": prediction.location,
            "processing_time": prediction.processing_time,
            "created_at": prediction.created_at,
            "model_type": model_type,
        },
    }


@router.post("/video")
def predict_video_upload(
    file: UploadFile = File(...),
    model_type: Literal["road_damage", "accident"] = "road_damage",
    db: Session = Depends(get_db),
):
    video_path = save_uploaded_video(file)
    try:
        result = predict_video(
            db=db,
            video_path=video_path,
            model_type=model_type,
            display_name=file.filename or "uploaded-video",
        )
    except FileNotFoundError as exc:
        raise HTTPException(status_code=503, detail=str(exc)) from exc

    prediction = result["prediction"]
    return {
        "status": "success",
        "message": "Video analysis completed successfully.",
        "prediction": {
            "id": prediction.id,
            "image_name": prediction.image_name,
            "image_url": prediction.image_url,
            "issue": prediction.issue,
            "confidence": prediction.confidence,
            "severity": prediction.severity,
            "location": prediction.location,
            "processing_time": prediction.processing_time,
            "created_at": prediction.created_at,
            "model_type": model_type,
        },
        "video_summary": {
            "duration_seconds": result["duration_seconds"],
            "frames_analyzed": result["frames_analyzed"],
            "frames_with_detections": result["frames_with_detections"],
        },
    }


@router.post("/live-frame")
def predict_live_frame(file: UploadFile = File(...)):
    image_bytes = file.file.read(4 * 1024 * 1024 + 1)
    if not image_bytes:
        raise HTTPException(status_code=400, detail="Camera frame is empty.")
    if len(image_bytes) > 4 * 1024 * 1024:
        raise HTTPException(status_code=413, detail="Camera frame exceeds the 4 MB limit.")

    try:
        return detect_live_accident_frame(image_bytes)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    except FileNotFoundError as exc:
        raise HTTPException(status_code=503, detail=str(exc)) from exc