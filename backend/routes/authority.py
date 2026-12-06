from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from database.database import get_db
from database.models import AuthorityAction
from schemas.authority import AuthorityActionCreate


router = APIRouter(prefix="/authority/actions", tags=["Authority"])


@router.get("/")
def list_authority_actions(db: Session = Depends(get_db)):
    actions = (
        db.query(AuthorityAction)
        .order_by(AuthorityAction.created_at.desc())
        .limit(100)
        .all()
    )
    return actions


@router.post("/", status_code=201)
def create_authority_action(
    payload: AuthorityActionCreate,
    db: Session = Depends(get_db),
):
    action = AuthorityAction(
        action_type=payload.action_type,
        location=payload.location.strip(),
        notes=payload.notes.strip() if payload.notes else None,
        status="awaiting_review",
        external_dispatch_enabled=False,
    )
    db.add(action)
    db.commit()
    db.refresh(action)
    return action
