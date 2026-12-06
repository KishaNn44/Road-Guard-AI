from pathlib import Path
from uuid import uuid4

from fastapi import HTTPException, UploadFile
from PIL import Image, UnidentifiedImageError


UPLOAD_FOLDER = Path(__file__).resolve().parents[1] / "uploads"
MAX_IMAGE_SIZE = 20 * 1024 * 1024
MAX_VIDEO_SIZE = 100 * 1024 * 1024
IMAGE_EXTENSIONS = {
    "JPEG": ".jpg",
    "PNG": ".png",
    "WEBP": ".webp",
    "BMP": ".bmp",
}
VIDEO_EXTENSIONS = {".mp4", ".webm", ".mov", ".avi", ".m4v"}


def save_uploaded_file(file: UploadFile) -> str:
    if not file.filename:
        raise HTTPException(status_code=400, detail="An image filename is required.")

    try:
        file.file.seek(0, 2)
        file_size = file.file.tell()
        file.file.seek(0)
    except OSError as exc:
        raise HTTPException(status_code=400, detail="Unable to read uploaded image.") from exc

    if file_size > MAX_IMAGE_SIZE:
        raise HTTPException(status_code=413, detail="Image exceeds the 20 MB upload limit.")

    try:
        with Image.open(file.file) as image:
            image_format = image.format
            image.verify()
    except (UnidentifiedImageError, OSError) as exc:
        raise HTTPException(status_code=400, detail="Upload must be a valid JPEG, PNG, WEBP, or BMP image.") from exc
    finally:
        file.file.seek(0)

    extension = IMAGE_EXTENSIONS.get(image_format or "")
    if extension is None:
        raise HTTPException(status_code=400, detail="Unsupported image format.")

    UPLOAD_FOLDER.mkdir(parents=True, exist_ok=True)
    file_path = UPLOAD_FOLDER / f"{uuid4().hex}{extension}"
    with file_path.open("wb") as destination:
        destination.write(file.file.read(MAX_IMAGE_SIZE + 1))

    if file_path.stat().st_size > MAX_IMAGE_SIZE:
        file_path.unlink(missing_ok=True)
        raise HTTPException(status_code=413, detail="Image exceeds the 20 MB upload limit.")

    return str(file_path)


def save_uploaded_video(file: UploadFile) -> str:
    if not file.filename:
        raise HTTPException(status_code=400, detail="A video filename is required.")

    extension = Path(file.filename).suffix.lower()
    if extension not in VIDEO_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail="Upload an MP4, WEBM, MOV, AVI, or M4V video.",
        )

    try:
        file.file.seek(0, 2)
        file_size = file.file.tell()
        file.file.seek(0)
    except OSError as exc:
        raise HTTPException(status_code=400, detail="Unable to read uploaded video.") from exc

    if file_size == 0:
        raise HTTPException(status_code=400, detail="The uploaded video is empty.")
    if file_size > MAX_VIDEO_SIZE:
        raise HTTPException(status_code=413, detail="Video exceeds the 100 MB upload limit.")

    UPLOAD_FOLDER.mkdir(parents=True, exist_ok=True)
    file_path = UPLOAD_FOLDER / f"{uuid4().hex}{extension}"
    with file_path.open("wb") as destination:
        destination.write(file.file.read(MAX_VIDEO_SIZE + 1))

    if file_path.stat().st_size > MAX_VIDEO_SIZE:
        file_path.unlink(missing_ok=True)
        raise HTTPException(status_code=413, detail="Video exceeds the 100 MB upload limit.")

    return str(file_path)
