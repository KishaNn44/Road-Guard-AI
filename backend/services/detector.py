from pathlib import Path
from threading import Lock
from io import BytesIO

import cv2
import numpy as np
from PIL import Image, UnidentifiedImageError
from ultralytics import YOLO


MODEL_DIR = Path(__file__).resolve().parents[1] / "models"
RESULT_DIR = Path(__file__).resolve().parents[1] / "uploads" / "results"
MODEL_FILES = {
    "road_damage": "road_damage_best.pt",
    "accident": "accident_best.pt",
}
MODEL_DETAILS = {
    "road_damage": {
        "name": "Road damage segmentation",
        "classes": ["Pothole"],
        "source": "FarzadNekouee/YOLOv8_Pothole_Segmentation_Road_Damage_Assessment",
        "license": "MIT",
    },
    "accident": {
        "name": "Road accident detection",
        "classes": [
            "bike_bike_accident",
            "bike_object_accident",
            "bike_person_accident",
            "car_bike_accident",
            "car_car_accident",
            "car_object_accident",
            "car_person_accident",
        ],
        "source": "VishalRMahajan/Nirikshan",
        "license": "MIT",
    },
}

RESULT_DIR.mkdir(parents=True, exist_ok=True)
_models: dict[str, YOLO] = {}
_model_lock = Lock()
_inference_locks = {model_type: Lock() for model_type in MODEL_FILES}


def get_model(model_type: str) -> YOLO:
    if model_type not in MODEL_FILES:
        raise ValueError(f"Unsupported model type: {model_type}")

    with _model_lock:
        if model_type in _models:
            return _models[model_type]

        model_path = MODEL_DIR / MODEL_FILES[model_type]
        if not model_path.is_file():
            raise FileNotFoundError(
                f"Model weights not found: {model_path}. "
                "Restore the model file or update the configured model path."
            )

        model = YOLO(str(model_path))
        _models[model_type] = model
        return model


def get_model_status() -> list[dict]:
    return [
        {
            "id": model_type,
            **details,
            "file": MODEL_FILES[model_type],
            "available": (MODEL_DIR / MODEL_FILES[model_type]).is_file(),
            "loaded": model_type in _models,
        }
        for model_type, details in MODEL_DETAILS.items()
    ]


def detect_live_accident_frame(image_bytes: bytes) -> dict:
    try:
        with Image.open(BytesIO(image_bytes)) as image:
            width, height = image.size
            if width < 1 or height < 1 or width * height > 16_777_216:
                raise ValueError("Camera frames must be 16 megapixels or smaller.")
            image.verify()
    except (Image.DecompressionBombError, UnidentifiedImageError, OSError) as exc:
        raise ValueError("Uploaded camera frame is not a valid image.") from exc

    frame = cv2.imdecode(np.frombuffer(image_bytes, dtype=np.uint8), cv2.IMREAD_COLOR)
    if frame is None:
        raise ValueError("Uploaded camera frame is not a valid image.")

    height, width = frame.shape[:2]
    if height * width > 16_777_216:
        raise ValueError("Camera frames must be 16 megapixels or smaller.")

    model = get_model("accident")
    with _inference_locks["accident"]:
        result = model(frame, verbose=False)[0]
    detections = []
    for box in result.boxes:
        class_name = str(model.names[int(box.cls[0])])
        if "accident" not in class_name.lower():
            continue

        x1, y1, x2, y2 = (float(value) for value in box.xyxy[0].tolist())
        detections.append(
            {
                "label": class_name.replace("_", " ").title(),
                "confidence": round(float(box.conf[0]) * 100, 2),
                "box": [
                    round(max(0.0, min(1.0, x1 / width)), 5),
                    round(max(0.0, min(1.0, y1 / height)), 5),
                    round(max(0.0, min(1.0, x2 / width)), 5),
                    round(max(0.0, min(1.0, y2 / height)), 5),
                ],
            }
        )

    return {"width": width, "height": height, "detections": detections}


def detect(image_path: str, model_type: str) -> dict:
    model = get_model(model_type)
    with _inference_locks[model_type]:
        results = model(image_path, verbose=False)
    result = results[0]

    output_path = RESULT_DIR / Path(image_path).name
    result.save(filename=str(output_path))

    boxes = list(result.boxes)
    if model_type == "accident":
        accident_boxes = [
            box
            for box in boxes
            if "accident" in str(model.names[int(box.cls[0])]).lower()
        ]
        if not accident_boxes:
            return {
                "issue": "No Accident Detected",
                "confidence": 0.0,
                "severity": "Low",
                "location": "Location unavailable",
                "image_url": f"/uploads/results/{output_path.name}",
                "model_type": model_type,
            }
        selected_boxes = accident_boxes
    else:
        selected_boxes = boxes

    if not selected_boxes:
        return {
            "issue": "No Road Damage Detected",
            "confidence": 0.0,
            "severity": "Low",
            "location": "Location unavailable",
            "image_url": f"/uploads/results/{output_path.name}",
            "model_type": model_type,
        }

    best_box = max(selected_boxes, key=lambda box: float(box.conf[0]))
    issue = str(model.names[int(best_box.cls[0])])
    confidence = round(float(best_box.conf[0]) * 100, 2)
    is_accident = model_type == "accident"

    return {
        "issue": issue.replace("_", " ").title(),
        "confidence": confidence,
        "severity": "Critical" if is_accident else "High",
        "location": "Location unavailable",
        "image_url": f"/uploads/results/{output_path.name}",
        "model_type": model_type,
    }


def detect_road_issue(image_path: str) -> dict:
    return detect(image_path, "road_damage")
