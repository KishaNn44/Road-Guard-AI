import math
import os
import tempfile
import time
from pathlib import Path

import cv2
from fastapi import HTTPException
from sqlalchemy.orm import Session

from database.crud import create_prediction
from services.detector import RESULT_DIR, detect


MAX_VIDEO_DURATION_SECONDS = 60
MAX_VIDEO_FRAMES = 30
MAX_VIDEO_FRAME_PIXELS = 16_777_216


def predict_video(
    db: Session,
    video_path: str,
    model_type: str,
    display_name: str,
) -> dict:
    start_time = time.perf_counter()
    capture = cv2.VideoCapture(video_path)
    result_paths: list[Path] = []
    keep_result_path: Path | None = None
    try:
        if not capture.isOpened():
            raise HTTPException(
                status_code=400,
                detail="The uploaded file is not a supported or readable video.",
            )

        fps = capture.get(cv2.CAP_PROP_FPS)
        frame_count = int(capture.get(cv2.CAP_PROP_FRAME_COUNT))
        frame_width = int(capture.get(cv2.CAP_PROP_FRAME_WIDTH))
        frame_height = int(capture.get(cv2.CAP_PROP_FRAME_HEIGHT))
        duration = frame_count / fps if fps > 0 else 0
        if frame_count < 1 or fps <= 0 or duration > MAX_VIDEO_DURATION_SECONDS:
            raise HTTPException(
                status_code=400,
                detail=f"Video must be readable and no longer than {MAX_VIDEO_DURATION_SECONDS} seconds.",
            )
        if frame_width < 1 or frame_height < 1 or frame_width * frame_height > MAX_VIDEO_FRAME_PIXELS:
            raise HTTPException(
                status_code=400,
                detail="Video frames must be 16 megapixels or smaller.",
            )

        step = max(1, math.ceil(frame_count / MAX_VIDEO_FRAMES))
        observations: list[dict] = []
        representative: dict | None = None
        with tempfile.TemporaryDirectory(prefix="roadguard-video-") as frame_dir:
            for frame_number in range(0, frame_count, step):
                capture.set(cv2.CAP_PROP_POS_FRAMES, frame_number)
                success, frame = capture.read()
                if not success:
                    continue

                frame_name = f"{Path(video_path).stem}-frame-{frame_number:08d}.jpg"
                frame_path = str(Path(frame_dir) / frame_name)
                if not cv2.imwrite(frame_path, frame):
                    continue

                detection = detect(frame_path, model_type)
                observations.append(detection)
                result_paths.append(RESULT_DIR / Path(detection["image_url"]).name)
                if representative is None or detection["confidence"] > representative["confidence"]:
                    representative = detection

        if not observations or representative is None:
            raise HTTPException(status_code=400, detail="No readable frames were found in the video.")

        positives = [
            observation
            for observation in observations
            if observation["confidence"] > 0
        ]
        if positives:
            issue_counts: dict[str, int] = {}
            for observation in positives:
                issue_counts[observation["issue"]] = issue_counts.get(observation["issue"], 0) + 1
            issue = max(
                issue_counts,
                key=lambda label: (
                    issue_counts[label],
                    max(item["confidence"] for item in positives if item["issue"] == label),
                ),
            )
            selected = [item for item in positives if item["issue"] == issue]
            confidence = round(
                sum(item["confidence"] for item in selected) / len(selected),
                2,
            )
            severity = "Critical" if model_type == "accident" else "High"
            result_frame = max(selected, key=lambda item: item["confidence"])
        else:
            issue = "No Accident Detected" if model_type == "accident" else "No Road Damage Detected"
            confidence = 0.0
            severity = "Low"
            result_frame = representative

        keep_result_path = RESULT_DIR / Path(result_frame["image_url"]).name
        processing_time = round(time.perf_counter() - start_time, 4)
        prediction = create_prediction(
            db=db,
            image_name=os.path.basename(display_name),
            image_url=result_frame["image_url"],
            issue=issue,
            confidence=confidence,
            severity=severity,
            location="Location unavailable",
            processing_time=processing_time,
            model_type=model_type,
        )
        return {
            "prediction": prediction,
            "frames_analyzed": len(observations),
            "frames_with_detections": len(positives),
            "duration_seconds": round(duration, 2),
        }
    finally:
        capture.release()
        Path(video_path).unlink(missing_ok=True)
        for result_path in result_paths:
            if result_path != keep_result_path:
                result_path.unlink(missing_ok=True)
