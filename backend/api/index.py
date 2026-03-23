"""
index.py — FastAPI Backend for Portfolio
========================================
Deployed as a Vercel serverless function.

Endpoints:
  GET  /api/projects       — List all projects
  POST /api/projects       — Create a new project (auth required)
  PUT  /api/projects/{id}  — Update a project  (auth required)
  DELETE /api/projects/{id}— Delete a project  (auth required)
  POST /api/contact        — Store a contact message
  GET  /api/messages       — List contact messages (auth required)

All data is stored in Supabase (PostgreSQL).
"""

import os
from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr
from typing import Optional
from supabase import create_client, Client

# ──────── Supabase Client ────────
# These must be set as environment variables in Vercel
SUPABASE_URL = os.environ.get("SUPABASE_URL", "")
SUPABASE_KEY = os.environ.get("SUPABASE_SERVICE_KEY", "")

supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)

# ──────── FastAPI App ────────
app = FastAPI(title="Portfolio API", docs_url="/api/docs")

# Allow requests from your Netlify frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, replace with your Netlify domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ──────── Pydantic Models ────────
class ProjectCreate(BaseModel):
    """Schema for creating or updating a project."""
    title: str
    description: str
    tech_stack: Optional[str] = ""
    link: Optional[str] = ""


class ContactMessage(BaseModel):
    """Schema for a contact form submission."""
    name: str
    email: str
    message: str


# ──────── Helper: Verify Auth Token ────────
async def verify_token(request: Request) -> dict:
    """
    Extracts and verifies the Supabase JWT from the Authorization header.
    Returns the user object if valid, raises 401 otherwise.
    """
    auth_header = request.headers.get("Authorization", "")
    if not auth_header.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Missing or invalid token")

    token = auth_header.replace("Bearer ", "")
    try:
        # Verify the JWT with Supabase
        user_response = supabase.auth.get_user(token)
        if not user_response or not user_response.user:
            raise HTTPException(status_code=401, detail="Invalid token")
        return user_response.user
    except Exception:
        raise HTTPException(status_code=401, detail="Authentication failed")


# ═══════════════════════════════════
# PROJECTS ENDPOINTS
# ═══════════════════════════════════

@app.get("/api/projects")
async def get_projects():
    """
    GET /api/projects
    Returns all projects ordered by id (newest first).
    Public endpoint — no auth required.
    """
    try:
        response = supabase.table("projects").select("*").order("id", desc=True).execute()
        return response.data
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/api/projects")
async def create_project(project: ProjectCreate, request: Request):
    """
    POST /api/projects
    Creates a new project. Requires authentication.
    """
    await verify_token(request)

    try:
        response = supabase.table("projects").insert({
            "title": project.title,
            "description": project.description,
            "tech_stack": project.tech_stack,
            "link": project.link,
        }).execute()
        return response.data[0] if response.data else {"message": "Created"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.put("/api/projects/{project_id}")
async def update_project(project_id: int, project: ProjectCreate, request: Request):
    """
    PUT /api/projects/{id}
    Updates an existing project by ID. Requires authentication.
    """
    await verify_token(request)

    try:
        response = (
            supabase.table("projects")
            .update({
                "title": project.title,
                "description": project.description,
                "tech_stack": project.tech_stack,
                "link": project.link,
            })
            .eq("id", project_id)
            .execute()
        )
        if not response.data:
            raise HTTPException(status_code=404, detail="Project not found")
        return response.data[0]
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.delete("/api/projects/{project_id}")
async def delete_project(project_id: int, request: Request):
    """
    DELETE /api/projects/{id}
    Deletes a project by ID. Requires authentication.
    """
    await verify_token(request)

    try:
        response = (
            supabase.table("projects")
            .delete()
            .eq("id", project_id)
            .execute()
        )
        return {"message": "Deleted successfully"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# ═══════════════════════════════════
# CONTACT ENDPOINT
# ═══════════════════════════════════

@app.post("/api/contact")
async def submit_contact(msg: ContactMessage):
    """
    POST /api/contact
    Stores a contact form message. Public endpoint.
    """
    try:
        response = supabase.table("messages").insert({
            "name": msg.name,
            "email": msg.email,
            "message": msg.message,
        }).execute()
        return {"message": "Message received! Thank you."}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/api/messages")
async def get_messages(request: Request):
    """
    GET /api/messages
    Returns all contact messages. Requires authentication.
    """
    await verify_token(request)

    try:
        response = supabase.table("messages").select("*").order("id", desc=True).execute()
        return response.data
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# ──────── Health Check ────────
@app.get("/api")
async def health():
    """Simple health check endpoint."""
    return {"status": "ok", "service": "Portfolio API"}
