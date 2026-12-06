from sqlalchemy.orm import Session

from database.models import Prediction


def get_history(db: Session):
    """
    Fetch all predictions from SQLite.
    Latest prediction appears first.
    """

    history = (
        db.query(Prediction)
        .order_by(Prediction.id.desc())
        .all()
    )

    return history