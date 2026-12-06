from fastapi import APIRouter

router = APIRouter(
    prefix="/health",
    tags=["Health"]
)


@router.get("/")
def health():
    return {
        "status": "Healthy",
        "service": "RoadGuard AI Backend",
        "version": "1.0.0"
    }