from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from sqlalchemy import inspect, text

from routes.health import router as health_router
from routes.predict import router as predict_router
from routes.analytics import router as analytics_router
from routes.history import router as history_router
from routes.reports import router as reports_router
from routes.models import router as models_router
from routes.authority import router as authority_router


# Database imports
from database.database import Base, engine
from database import models
from services.detector import RESULT_DIR


# Create database tables
Base.metadata.create_all(bind=engine)
prediction_columns = {column["name"] for column in inspect(engine).get_columns("predictions")}
if "model_type" not in prediction_columns:
    with engine.begin() as connection:
        connection.execute(
            text(
                "ALTER TABLE predictions "
                "ADD COLUMN model_type VARCHAR NOT NULL DEFAULT 'road_damage'"
            )
        )


app = FastAPI(
    title="RoadGuard AI API",
    description="Backend API for Kathmandu Road Condition Monitoring",
    version="1.0.0",
)


# ==============================
# CORS Configuration
# ==============================

app.add_middleware(
    CORSMiddleware,

    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5174",
    ],

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"],
)


# ==============================
# Serve Uploaded Images
# ==============================
# This allows frontend dashboard
# to display YOLO result images
#
# Example:
# http://127.0.0.1:8000/uploads/results/image.jpg
# ==============================

app.mount(
    "/uploads",
    StaticFiles(directory=str(RESULT_DIR.parent)),
    name="uploads",
)


# ==============================
# API Routes
# ==============================

app.include_router(health_router)

app.include_router(predict_router)

app.include_router(analytics_router)

app.include_router(history_router)

app.include_router(reports_router)

app.include_router(models_router)

app.include_router(authority_router)


# ==============================
# Root Endpoint
# ==============================

@app.get("/", tags=["Root"])
def root():

    return {
        "message": "Welcome to RoadGuard AI Backend 🚀",
        "status": "Running",
    }