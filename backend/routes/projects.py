import json
from pathlib import Path
from typing import Optional
from fastapi import APIRouter, HTTPException, Query

router = APIRouter(prefix="/api/projects", tags=["Projects"])

PROJECTS_FILE = Path(__file__).resolve().parent.parent / "data" / "projects.json"


def _load_projects():
    with open(PROJECTS_FILE, "r", encoding="utf-8") as f:
        return json.load(f)


@router.get("")
def list_projects(category: Optional[str] = Query(default=None)):
    projects = _load_projects()
    if category and category.lower() != "all":
        filtered = [
            p for p in projects
            if p.get("category", "").lower() == category.lower()
        ]
        return {"success": True, "count": len(filtered), "data": filtered}
    return {"success": True, "count": len(projects), "data": projects}


@router.get("/{project_id}")
def get_project(project_id: str):
    projects = _load_projects()
    project = next((p for p in projects if p.get("id") == project_id), None)
    if not project:
        raise HTTPException(
            status_code=404,
            detail={"success": False, "message": "Project not found"},
        )
    return {"success": True, "data": project}
