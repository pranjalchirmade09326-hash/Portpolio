import json
from pathlib import Path
from typing import Optional
from fastapi import APIRouter, HTTPException, Query
from psycopg2.extras import RealDictCursor
from config.db import get_connection, put_connection, is_db_connected

router = APIRouter(prefix="/api/projects", tags=["Projects"])

PROJECTS_FILE = Path(__file__).resolve().parent.parent / "data" / "projects.json"


def _load_projects_json():
    with open(PROJECTS_FILE, "r", encoding="utf-8") as f:
        return json.load(f)


def _load_projects_from_db(category: Optional[str] = None):
    if not is_db_connected():
        return None
    conn = None
    try:
        conn = get_connection()
        if not conn:
            return None
        with conn.cursor(cursor_factory=RealDictCursor) as cursor:
            if category and category.lower() != "all":
                cursor.execute(
                    "SELECT id, title, category, tagline, description, github_url, tech_stack "
                    "FROM projects WHERE LOWER(category) = LOWER(%s)",
                    (category,),
                )
            else:
                cursor.execute(
                    "SELECT id, title, category, tagline, description, github_url, tech_stack "
                    "FROM projects"
                )
            rows = [dict(r) for r in cursor.fetchall()]
            return rows
    except Exception:
        return None
    finally:
        if conn:
            put_connection(conn)


@router.get("")
def list_projects(category: Optional[str] = Query(default=None)):
    projects = _load_projects_json()
    if category and category.lower() != "all":
        filtered = [
            p for p in projects
            if p.get("category", "").lower() == category.lower()
        ]
        return {"success": True, "count": len(filtered), "data": filtered}
    return {"success": True, "count": len(projects), "data": projects}


@router.get("/db")
def list_projects_db(category: Optional[str] = Query(default=None)):
    rows = _load_projects_from_db(category)
    if rows is None:
        raise HTTPException(
            status_code=503,
            detail={"success": False, "message": "Neon PostgreSQL not connected"},
        )
    return {"success": True, "source": "postgres", "count": len(rows), "data": rows}


@router.get("/{project_id}")
def get_project(project_id: str):
    projects = _load_projects_json()
    project = next((p for p in projects if p.get("id") == project_id), None)
    if not project:
        raise HTTPException(
            status_code=404,
            detail={"success": False, "message": "Project not found"},
        )
    return {"success": True, "data": project}
