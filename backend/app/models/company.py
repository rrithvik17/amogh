from sqlalchemy import Boolean, Column, Integer, String, Float, ForeignKey
from sqlalchemy.orm import relationship
from app.db.base_class import Base

class CompanyProfile(Base):
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("user.id"), unique=True, nullable=False)
    
    # Basic
    company_name = Column(String, nullable=True)
    registration_number = Column(String, nullable=True)
    gstin = Column(String, nullable=True)
    website = Column(String, nullable=True)
    address = Column(String, nullable=True)

    # Financial
    minimum_turnover = Column(Float, default=0.0) # Crores
    net_worth = Column(Float, default=0.0)
    solvency_amount = Column(Float, default=0.0)
    tender_fee = Column(Float, default=0.0)
    pbg_percentage = Column(Float, default=0.0)

    # Technical
    required_experience_years = Column(Integer, default=0)
    past_projects_count = Column(Integer, default=0)
    project_value_criterion = Column(Float, default=0.0)
    manpower_required = Column(Integer, default=0)
    certifications = Column(String, nullable=True) # CSV

    # Legal
    consortium_allowed = Column(Boolean, default=True)
    blacklisting_declaration = Column(Boolean, default=False)
    local_office_required = Column(Boolean, default=False)

    user = relationship("User")
