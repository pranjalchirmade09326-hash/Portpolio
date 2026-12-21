import json
import time
from datetime import datetime, timezone
from pathlib import Path
from typing import Optional
from fastapi import APIRouter, HTTPException, status
from pydantic import BaseModel, Field
from config.db import get_connection, is_db_connected

router = APIRouter(prefix="/api/contact", tags=["Contact"])

MESSAGES_FILE = Path(__file__).resolve().parent.parent / "data" / "messages.json"


def _ensure_messages_file():
    if not MESSAGES_FILE.exists():
        MESSAGES_FILE.write_text("[]", encoding="utf-8")


class ContactRequest(BaseModel):
    name: str = Field(..., min_length=1)
    email: str = Field(..., min_length=1)
    subject: Optional[str] = "Portfolio Inquiry"
    message: str = Field(..., min_length=1)


@router.post("", status_code=status.HTTP_201_CREATED)
def submit_contact(payload: ContactRequest):
    name = payload.name.strip()
    email = payload.email.strip()
    message = payload.message.strip()
    safe_subject = (payload.subject or "Portfolio Inquiry").strip() or "Portfolio Inquiry"

    if not name or not email or not message:
        raise HTTPException(
            status_code=400,
            detail={"success": False, "message": "Please provide name, email, and message."},
        )

    saved_in_mysql = False

    # 1. Try saving into MySQL
    if is_db_connected():
        conn = None
        try:
            conn = get_connection()
            if conn:
                cursor = conn.cursor()
                sql = "INSERT INTO messages (name, email, subject, message) VALUES (%s, %s, %s, %s)"
                cursor.execute(sql, (name, email, safe_subject, message))
                conn.commit()
                saved_in_mysql = True
                print(f"✅ [MySQL Insert] Message from {name} saved into MySQL (ID: {cursor.lastrowid})")
                cursor.close()
        except Exception as db_err:
            print(f"⚠️ [MySQL Error] Could not insert to MySQL, saving to backup file: {db_err}")
        finally:
            if conn:
                conn.close()

    # 2. Always keep backup in JSON
    _ensure_messages_file()
    new_message = {
        "id": str(int(time.time() * 1000)),
        "name": name,
        "email": email,
        "subject": safe_subject,
        "message": message,
        "savedInMysql": saved_in_mysql,
        "receivedAt": datetime.now(timezone.utc).isoformat(),
    }

    try:
        raw = MESSAGES_FILE.read_text(encoding="utf-8") or "[]"
        messages = json.loads(raw)
        messages.append(new_message)
        MESSAGES_FILE.write_text(json.dumps(messages, indent=2), encoding="utf-8")
        print(f"📩 [Contact Form] Delivered from {name} ({email})")
        return {
            "success": True,
            "message": "Thank you! Your message has been received.",
            "savedInMysql": saved_in_mysql,
            "data": {
                "id": new_message["id"],
                "name": new_message["name"],
                "receivedAt": new_message["receivedAt"],
            },
        }
    except Exception as err:
        print(f"Error saving message to backup: {err}")
        raise HTTPException(
            status_code=500,
            detail={"success": False, "message": "Server error while saving message."},
        )


@router.get("/messages")
def get_messages():
    if is_db_connected():
        conn = None
        try:
            conn = get_connection()
            if conn:
                cursor = conn.cursor(dictionary=True)
                cursor.execute("SELECT * FROM messages ORDER BY id DESC")
                rows = cursor.fetchall()
                cursor.close()
                return {"success": True, "source": "mysql", "count": len(rows), "data": rows}
        except Exception:
            print("Falling back to file...")
        finally:
            if conn:
                conn.close()

    try:
        _ensure_messages_file()
        raw = MESSAGES_FILE.read_text(encoding="utf-8") or "[]"
        messages = json.loads(raw)
        return {"success": True, "source": "file", "count": len(messages), "data": messages}
    except Exception:
        raise HTTPException(
            status_code=500,
            detail={"success": False, "message": "Could not read messages."},
        )
