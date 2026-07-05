import os
from pathlib import Path

from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routers import books

# Load centralized .env from the project root (one folder above backend/)
load_dotenv(Path(__file__).resolve().parent.parent / ".env")

app = FastAPI(title="Book Shop API", version="0.1.0")

cors_origin = os.getenv("CORS_ORIGIN", "http://localhost:5173")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[cors_origin],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/health")
def health_check():
    """Health check endpoint — confirms the server is running."""
    return {"status": "ok"}


app.include_router(books.router, prefix="/api")
