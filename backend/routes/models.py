from fastapi import APIRouter

from services.detector import get_model_status


router = APIRouter(prefix="/models", tags=["Models"])


@router.get("/")
def model_status():
    return get_model_status()
