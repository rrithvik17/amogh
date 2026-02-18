from typing import List
from sqlalchemy.orm import Session
from app.models.tender import Tender, TenderRequirement
from app.schemas.tender import TenderCreate, TenderUpdate
import uuid

def get(db: Session, id: str):
    return db.query(Tender).filter(Tender.id == id).first()

def get_multi_by_user(db: Session, user_id: int, skip: int = 0, limit: int = 100):
    return db.query(Tender).filter(Tender.user_id == user_id).offset(skip).limit(limit).all()

def create_with_owner(db: Session, obj_in: TenderCreate, user_id: int, file_path: str = None):
    db_obj = Tender(
        id=str(uuid.uuid4()),
        title=obj_in.title,
        description=obj_in.description,
        user_id=user_id,
        file_path=file_path
    )
    db.add(db_obj)
    db.commit()
    db.refresh(db_obj)
    return db_obj

def update(db: Session, db_obj: Tender, obj_in: TenderUpdate):
    obj_data = obj_in.dict(exclude_unset=True)
    for field in obj_data:
        setattr(db_obj, field, obj_data[field])
    db.add(db_obj)
    db.commit()
    db.refresh(db_obj)
    return db_obj

def create_requirement(db: Session, tender_id: str, text: str, category: str = "General"):
    db_obj = TenderRequirement(tender_id=tender_id, text=text, category=category)
    db.add(db_obj)
    db.commit()
    return db_obj
