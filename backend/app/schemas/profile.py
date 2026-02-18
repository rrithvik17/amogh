from typing import Optional, List, Union
from pydantic import BaseModel

class ProfileBase(BaseModel):
    company_name: Optional[str] = "Acme Infra Solutions"
    registration_number: Optional[str] = ""
    gstin: Optional[str] = ""
    website: Optional[str] = ""
    address: Optional[str] = ""
    
    minimum_turnover: Optional[float] = 0.0
    emd_amount: Optional[float] = 0.0
    solvency_amount: Optional[float] = 0.0
    net_worth: Optional[float] = 0.0
    tender_fee: Optional[float] = 0.0
    pbg_percentage: Optional[float] = 0.0
    
    required_experience_years: Optional[int] = 0
    past_projects_count: Optional[int] = 0
    project_value_criterion: Optional[float] = 0.0
    manpower_required: Optional[int] = 0
    certifications: Optional[str] = ""
    
    consortium_allowed: Optional[bool] = True
    blacklisting_declaration: Optional[bool] = False
    local_office_required: Optional[bool] = False

class ProfileCreate(ProfileBase):
    pass

class ProfileUpdate(ProfileBase):
    pass

class CompanyProfile(ProfileBase):
    id: int
    user_id: int

    class Config:
        from_attributes = True
