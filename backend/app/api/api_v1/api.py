from fastapi import APIRouter
from app.api.api_v1.endpoints import auth, tenders, dashboard, profile

api_router = APIRouter()
api_router.include_router(auth.router, prefix="/auth", tags=["auth"])
# api_router.include_router(users.router, prefix="/users", tags=["users"])
api_router.include_router(tenders.router, prefix="/tenders", tags=["tenders"])
api_router.include_router(dashboard.router, prefix="/dashboard", tags=["dashboard"])
api_router.include_router(profile.router, prefix="/profile", tags=["profile"])
