import httpx
import os
import json
from app.core.config import settings
from openai import OpenAI

class LLMService:
    def __init__(self):
        self.ollama_url = f"{settings.OLLAMA_BASE_URL}/api/generate"
        self.openai_client = OpenAI(api_key=settings.OPENAI_API_KEY) if settings.OPENAI_API_KEY else None
        self.model = "llama3" # Default local model

    async def generate(self, prompt: str, system_prompt: str = "You are a helpful AI assistant.") -> str:
        if self.openai_client:
            return self._generate_openai(prompt, system_prompt)
        else:
            return await self._generate_ollama(prompt, system_prompt)

    async def _generate_ollama(self, prompt: str, system_prompt: str) -> str:
        async with httpx.AsyncClient() as client:
            try:
                response = await client.post(
                    self.ollama_url,
                    json={
                        "model": self.model,
                        "prompt": f"{system_prompt}\n\n{prompt}",
                        "stream": False
                    },
                    timeout=120.0
                )
                response.raise_for_status()
                return response.json()['response']
            except Exception as e:
                print(f"Ollama Error: {e}")
                return "Error generating response from local AI."

    def _generate_openai(self, prompt: str, system_prompt: str) -> str:
        try:
            response = self.openai_client.chat.completions.create(
                model="gpt-4-turbo",
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": prompt}
                ]
            )
            return response.choices[0].message.content
        except Exception as e:
            print(f"OpenAI Error: {e}")
            return "Error generating response from OpenAI."

llm_service = LLMService()
