from fastapi import APIRouter, Depends
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session

from database.database import get_db

from services.report_service import get_report_statistics
from services.pdf_service import generate_pdf_report


router = APIRouter(
    prefix="/reports",
    tags=["Reports"]
)



@router.get("/")
def reports(
    db: Session = Depends(get_db)
):

    return get_report_statistics(db)




@router.get("/download")
def download_report(
    db: Session = Depends(get_db)
):

    file_path = generate_pdf_report(db)


    return FileResponse(
        path=file_path,
        filename="RoadGuard_AI_Weekly_Report.pdf",
        media_type="application/pdf"
    )