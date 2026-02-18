from typing import Optional
from pydantic import BaseModel

class CompanyProfileBase(BaseModel):
    company_name: Optional[str] = None
    registration_number: Optional[str] = None
    gstin: Optional[str] = None
    website: Optional[str] = None
    address: Optional[str] = None

    minimum_turnover: float = 0.0
    net_worth: float = 0.0
    solvency_amount: float = 0.0
    tender_fee: float = 0.0
    pbg_percentage: float = 0.0

    required_experience_years: int = 0
    past_projects_count: int = 0
    project_value_criterion: float = 0.0
    manpower_required: int = 0
    certifications: Optional[str] = None

    consortium_allowed: bool = True
    blacklisting_declaration: bool = False
    local_office_required: bool = False

class CompanyProfileUpdate(CompanyProfileBase):
    pass

class CompanyProfile(CompanyProfileBase):
    id: int
    user_id: int

    class Config:
        from_attributes = True
