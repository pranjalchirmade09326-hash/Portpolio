import json
import time
from datetime import datetime, timezone
from pathlib import Path
from typing import Optional
from fastapi import APIRouter, HTTPException, status
from pydantic import BaseModel, Field
from psycopg2.extras import RealDictCursor
from config.db import get_connection, put_connection, is_db_connected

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

    saved_in_postgres = False
    pg_id = None

    # 1. Try saving into Neon PostgreSQL
    if is_db_connected():
        conn = None
        try:
            conn = get_connection()
            if conn:
                with conn.cursor() as cursor:
                    sql = (
                        "INSERT INTO messages (name, email, subject, message) "
                        "VALUES (%s, %s, %s, %s) RETURNING id"
                    )
                    cursor.execute(sql, (name, email, safe_subject, message))
                    pg_id = cursor.fetchone()[0]
                    conn.commit()
                    saved_in_postgres = True
                    print(f"✅ [Neon Postgres Insert] Message from {name} saved (ID: {pg_id})")
        except Exception as db_err:
            if conn:
                conn.rollback()
            print(f"⚠️ [Postgres Error] Could not insert to Neon Postgres, saving to backup file: {db_err}")
        finally:
            if conn:
                put_connection(conn)

    # 2. Always keep backup in JSON
    _ensure_messages_file()
    new_message = {
        "id": str(pg_id) if pg_id is not None else str(int(time.time() * 1000)),
        "name": name,
        "email": email,
        "subject": safe_subject,
        "message": message,
        "savedInPostgres": saved_in_postgres,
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
            "savedInPostgres": saved_in_postgres,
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
                with conn.cursor(cursor_factory=RealDictCursor) as cursor:
                    cursor.execute(
                        "SELECT id, name, email, subject, message, created_at "
                        "FROM messages ORDER BY id DESC"
                    )
                    rows = [dict(row) for row in cursor.fetchall()]
                    for row in rows:
                        if row.get("created_at"):
                            row["created_at"] = row["created_at"].isoformat()
                    return {"success": True, "source": "postgres", "count": len(rows), "data": rows}
        except Exception as err:
            print(f"Falling back to file ({err})...")
        finally:
            if conn:
                put_connection(conn)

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
