from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.api_v1.api import api_router
from app.core.config import settings
from app.db.init_db import init_db
from app.db.session import SessionLocal

app = FastAPI(title="TenderTitan Enterprise API", openapi_url="/api/v1/openapi.json")

# CORS
origins = [
    "http://localhost:3000",
    "http://localhost:8000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def startup_event():
    db = SessionLocal()
    init_db(db) # Initialize DB tables if needed

app.include_router(api_router, prefix="/api/v1")

@app.get("/")
def root():
    return {"message": "TenderTitan Enterprise API is running"}
