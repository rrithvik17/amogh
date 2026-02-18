from sqlalchemy.orm import Session
from app.models.company import CompanyProfile
from app.schemas.company import CompanyProfileUpdate

def get_by_user_id(db: Session, user_id: int):
    return db.query(CompanyProfile).filter(CompanyProfile.user_id == user_id).first()

def create_with_user(db: Session, user_id: int):
    db_obj = CompanyProfile(user_id=user_id)
    db.add(db_obj)
    db.commit()
    db.refresh(db_obj)
    return db_obj

def update(db: Session, db_obj: CompanyProfile, obj_in: CompanyProfileUpdate):
    obj_data = obj_in.dict(exclude_unset=True)
    for field in obj_data:
        setattr(db_obj, field, obj_data[field])
    db.add(db_obj)
    db.commit()
    db.refresh(db_obj)
    return db_obj
