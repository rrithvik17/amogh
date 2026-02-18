from sqlalchemy import Column, Integer, String, Float, Boolean, ForeignKey, ARRAY
from sqlalchemy.orm import relationship
from app.db.base import Base

class CompanyProfile(Base):
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("user.id"), unique=True)
    
    # Basic Info
    company_name = Column(String, default="Acme Infra Solutions")
    registration_number = Column(String, default="")
    gstin = Column(String, default="")
    website = Column(String, default="")
    address = Column(String, default="")
    
    # Financial Parameters
    minimum_turnover = Column(Float, default=0.0)
    emd_amount = Column(Float, default=0.0)
    solvency_amount = Column(Float, default=0.0)
    net_worth = Column(Float, default=0.0)
    tender_fee = Column(Float, default=0.0)
    pbg_percentage = Column(Float, default=0.0)
    
    # Technical & Experience
    required_experience_years = Column(Integer, default=0)
    past_projects_count = Column(Integer, default=0)
    project_value_criterion = Column(Float, default=0.0)
    manpower_required = Column(Integer, default=0)
    certifications = Column(String, default="") # JSON string or comma-separated
    
    # Legal & Compliance
    consortium_allowed = Column(Boolean, default=True)
    blacklisting_declaration = Column(Boolean, default=False)
    local_office_required = Column(Boolean, default=False)
    
    user = relationship("User")
