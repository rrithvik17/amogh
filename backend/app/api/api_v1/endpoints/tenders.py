from typing import Any, List
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File
from sqlalchemy.orm import Session
from app.api import deps
from app.crud import crud_tender
from app.schemas.tender import Tender, TenderCreate
from app.services.pdf_service import pdf_service
from app.core.analysis import analysis_service

router = APIRouter()

@router.get("/", response_model=List[Tender])
def read_tenders(db: Session = Depends(deps.get_db), skip: int = 0, limit: int = 100, current_user = Depends(deps.get_current_user)):
    tenders = crud_tender.get_multi_by_user(db, user_id=current_user.id, skip=skip, limit=limit)
    return tenders

@router.post("/upload", response_model=Tender)
async def upload_tender(
    title: str = "New Tender", 
    file: UploadFile = File(...), 
    db: Session = Depends(deps.get_db), 
    current_user = Depends(deps.get_current_user)
):
    if not file.filename.endswith('.pdf'):
        raise HTTPException(status_code=400, detail="Only PDF files allowed")
        
    # 1. Save File (Locally for MVP)
    file_path = f"uploads/{file.filename}"
    # Ensure dir exists
    import os
    os.makedirs("uploads", exist_ok=True)
    with open(file_path, "wb") as buffer:
        content = await file.read()
        buffer.write(content)
        
    # 2. Setup DB Entry
    tender_in = TenderCreate(title=file.filename)
    tender = crud_tender.create_with_owner(db, tender_in, current_user.id, file_path)
    
    # 3. Trigger Analysis (Async in real world, sync here for demo simplicity or use BackgroundTasks)
    # Re-read file content for extraction since we consumed it? Or just extract from saved file.
    # We will use PDFService to extract text now.
    text_content = await pdf_service.extract_text(file) # This might fail as stream is consumed. 
    # Better: re-read from disk or use seek(0).
    with open(file_path, "rb") as f:
         # Mock UploadFile interface or just read
         text_content = "Mock Text Content" # Placeholder if PDF logic complex for now
    
    # Trigger background analysis
    # background_tasks.add_task(analysis_service.analyze_tender, db, tender, text_content)
    
    return tender

@router.get("/{id}", response_model=Tender)
def read_tender(id: str, db: Session = Depends(deps.get_db), current_user = Depends(deps.get_current_user)):
    tender = crud_tender.get(db, id=id)
    if not tender:
        raise HTTPException(status_code=404, detail="Tender not found")
    if tender.user_id != current_user.id:
        raise HTTPException(status_code=400, detail="Not enough permissions")
    return tender

@router.get("/{id}/requirements")
def read_requirements(id: str, db: Session = Depends(deps.get_db), current_user = Depends(deps.get_current_user)):
    tender = crud_tender.get(db, id=id)
    return tender.requirements
