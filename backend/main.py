import json
import os
from contextlib import asynccontextmanager
from datetime import datetime, timezone
from pathlib import Path
from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from config.db import init_db, is_db_connected
from routes.contact import router as contact_router
from routes.projects import router as projects_router

load_dotenv()

PROFILE_FILE = Path(__file__).resolve().parent / "data" / "profile.json"


@asynccontextmanager
async def lifespan(app: FastAPI):
    init_db()
    print("===============================================")
    print("🚀 Portfolio Python (FastAPI) Backend started")
    print("🌐 Local API: http://127.0.0.1:8000/api/health")
    print("📖 Swagger Docs: http://127.0.0.1:8000/docs")
    print("===============================================")
    yield


app = FastAPI(
    title="Pranjal Chirmade Portfolio API",
    description="Python FastAPI REST Backend for Pranjal Chirmade's Personal Portfolio",
    version="2.0.0",
    lifespan=lifespan,
)

client_url = os.getenv("CLIENT_URL", "http://localhost:3000")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[client_url, "http://localhost:3000", "http://127.0.0.1:3000", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(projects_router)
app.include_router(contact_router)


@app.get("/api/profile")
def get_profile():
    with open(PROFILE_FILE, "r", encoding="utf-8") as f:
        profile_data = json.load(f)
    return {"success": True, "data": profile_data}


@app.get("/api/health")
def health_check():
    return {
        "status": "online",
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "service": "Pranjal Chirmade Portfolio API",
        "runtime": "Python FastAPI",
        "postgresConnected": is_db_connected(),
    }


if __name__ == "__main__":
    import uvicorn

    port = int(os.getenv("PORT", "8000"))
    uvicorn.run("main:app", host="0.0.0.0", port=port, reload=True)
