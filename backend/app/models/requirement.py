from sqlalchemy import Column, String, Integer, Float, ForeignKey
from sqlalchemy.orm import relationship
from app.db.base import Base

class Requirement(Base):
    id = Column(Integer, primary_key=True, index=True)
    tender_id = Column(String, ForeignKey("tender.id"))
    
    text = Column(String, nullable=False) # Clause text
    category = Column(String) # Financial, Technical, Legal
    confidence = Column(Float, default=0.0)
    match_score = Column(Float, default=0.0)
    status = Column(String) # Matched, Gap, Risk
    evidence = Column(String, nullable=True) # Extracted evidence from doc
    explanation = Column(String, nullable=True) # AI reasoning
    
    tender = relationship("Tender", back_populates="requirements")
