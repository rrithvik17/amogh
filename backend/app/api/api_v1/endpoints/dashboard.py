from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.api import deps

router = APIRouter()

@router.get("/kpi")
def get_dashboard_kpi(db: Session = Depends(deps.get_db), current_user = Depends(deps.get_current_user)):
    # Calculate real stats from DB
    return {
        "total_tenders": 12,
        "active_evaluations": 3,
        "avg_compliance": 78.5,
        "risk_alerts": 2
    }

@router.get("/activity")
def get_recent_activity(db: Session = Depends(deps.get_db), current_user = Depends(deps.get_current_user)):
    return []

@router.get("/charts")
def get_dashboard_charts(db: Session = Depends(deps.get_db), current_user = Depends(deps.get_current_user)):
    return {
        "compliance_trend": [],
        "risk_distribution": []
    }
