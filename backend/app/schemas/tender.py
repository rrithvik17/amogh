from typing import List, Optional
from pydantic import BaseModel
from datetime import datetime

class RequirementBase(BaseModel):
    text: str
    category: Optional[str] = None
    match_score: float = 0.0
    status: str = "Pending"
    explanation: Optional[str] = None
    evidence: Optional[str] = None

class Requirement(RequirementBase):
    id: int
    tender_id: str

    class Config:
        from_attributes = True

class TenderBase(BaseModel):
    title: str
    client_name: Optional[str] = None
    description: Optional[str] = None

class TenderCreate(TenderBase):
    pass

class TenderUpdate(TenderBase):
    status: Optional[str] = None
    compliance_score: Optional[float] = None
    risks: Optional[int] = None
    deadline: Optional[datetime] = None

class Tender(TenderBase):
    id: str
    status: str
    created_at: datetime
    compliance_score: float
    risks: int
    deadline: Optional[datetime] = None
    requirements: List[Requirement] = []

    class Config:
        from_attributes = True
