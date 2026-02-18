from sqlalchemy.orm import Session
from app.crud.crud_tender import update, create_requirement
from app.models.tender import Tender
from app.schemas.tender import TenderUpdate
from app.services.llm_service import llm_service
import json

class AnalysisService:
    async def analyze_tender(self, db: Session, tender: Tender, text_content: str):
        # 1. Extract Metadata
        metadata_prompt = f"""
        Extract the following information from this tender document text as JSON:
        - title: Project title
        - client_name: Name of the client/authority
        - deadline: Submission deadline (YYYY-MM-DD format if possible, else string)
        - contract_value: Estimated value (number only)
        - location: Project location
        
        Text: {text_content[:4000]}... (truncated)
        """
        
        try:
            metadata_json = await llm_service.generate(metadata_prompt, "You are a JSON extractor. Output ONLY valid JSON.")
            metadata = json.loads(self._clean_json(metadata_json))
            
            update(db, tender, TenderUpdate(
                title=metadata.get('title', tender.title),
                client_name=metadata.get('client_name'),
                # deadline parsing logic omitted for brevity
                status="Analyzed",
                compliance_score=85.0   # Mock score for MVP
            ))
            
        except Exception as e:
             print(f"Metadata extraction failed: {e}")

        # 2. Extract Requirements
        req_prompt = f"""
        Extract key mandatory requirements from this text. Return a JSON list of objects with 'text' and 'category' (Financial/Technical/Legal).
        Max 5 requirements.
        
        Text: {text_content[:4000]}... (truncated)
        """
        
        try:
            reqs_json = await llm_service.generate(req_prompt, "You are a JSON extractor. Output ONLY valid JSON.")
            reqs = json.loads(self._clean_json(reqs_json))
            
            if isinstance(reqs, list):
                for req in reqs:
                    create_requirement(db, tender.id, req.get('text', 'Unknown'), req.get('category', 'General'))
                    
        except Exception as e:
             print(f"Requirement extraction failed: {e}")

    def _clean_json(self, text: str) -> str:
        # Helper to clean markdown code blocks from LLM response
        text = text.replace("```json", "").replace("```", "").strip()
        return text

analysis_service = AnalysisService()
