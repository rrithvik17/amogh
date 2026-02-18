from sqlalchemy.orm import Session
from app.db import base
from app.core.config import settings
from app.db.session import engine

def init_db(db: Session):
    # Tables are created via Alembic in production, but for dev we can use create_all
    base.Base.metadata.create_all(bind=engine)
