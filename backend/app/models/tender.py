from sqlalchemy import Boolean, Column, Integer, String, Float, DateTime, ForeignKey, Text
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.db.base_class import Base

class Tender(Base):
    id = Column(String, primary_key=True, index=True) # UUID
    user_id = Column(Integer, ForeignKey("user.id"))
    
    title = Column(String, index=True)
    client_name = Column(String, index=True, nullable=True)
    description = Column(Text, nullable=True)
    status = Column(String, default="Analyzing") # Analyzing, Analyzed, Failed
    
    file_path = Column(String, nullable=True)
    
    # Extracted Metadata
    deadline = Column(DateTime, nullable=True)
    contract_value = Column(Float, nullable=True)
    location = Column(String, nullable=True)
    
    # Analysis Result
    compliance_score = Column(Float, default=0.0)
    risks = Column(Integer, default=0)
    
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    
    requirements = relationship("TenderRequirement", back_populates="tender", cascade="all, delete-orphan")

class TenderRequirement(Base):
    id = Column(Integer, primary_key=True, index=True)
    tender_id = Column(String, ForeignKey("tender.id"))
    
    text = Column(String, nullable=False)
    category = Column(String, nullable=True) # Financial, Technical, Legal
    
    match_score = Column(Float, default=0.0)
    status = Column(String, default="Pending") # Matched, Gap, Risk
    explanation = Column(Text, nullable=True)
    evidence = Column(Text, nullable=True)
    
    tender = relationship("Tender", back_populates="requirements")
