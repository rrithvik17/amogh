from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.api import deps
from app.crud import crud_profile
from app.schemas.company import CompanyProfile, CompanyProfileUpdate

router = APIRouter()

@router.get("/", response_model=CompanyProfile)
def read_profile(db: Session = Depends(deps.get_db), current_user = Depends(deps.get_current_user)):
    profile = crud_profile.get_by_user_id(db, user_id=current_user.id)
    if not profile:
        profile = crud_profile.create_with_user(db, user_id=current_user.id)
    return profile

@router.put("/", response_model=CompanyProfile)
def update_profile(
    profile_in: CompanyProfileUpdate, 
    db: Session = Depends(deps.get_db), 
    current_user = Depends(deps.get_current_user)
):
    profile = crud_profile.get_by_user_id(db, user_id=current_user.id)
    if not profile:
        profile = crud_profile.create_with_user(db, user_id=current_user.id)
    profile = crud_profile.update(db, db_obj=profile, obj_in=profile_in)
    return profile
