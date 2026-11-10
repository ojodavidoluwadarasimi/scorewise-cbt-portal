
import os
from datetime import datetime, timezone
from typing import Any, Literal
from uuid import UUID

import httpx
from fastapi import FastAPI, Header, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field


SUPABASE_URL = os.getenv("SUPABASE_URL", "").rstrip("/")
SUPABASE_ANON_KEY = os.getenv("SUPABASE_ANON_KEY", "")

app = FastAPI(
    title="ScoreWise API",
    description="Backend API for the ScoreWise CBT Portal",
    version="1.0.0",
)

allowed_origins = [
    origin.strip()
    for origin in os.getenv(
        "FRONTEND_ORIGINS",
        "https://scorewise-cbt-portal.netlify.app"
    ).split(",")
    if origin.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allow_headers=["Authorization", "Content-Type", "apikey"],
)


class ExamAttempt(BaseModel):
    exam: dict[str, Any]
    status: Literal["in_progress", "completed", "abandoned"] = "in_progress"
    result: dict[str, Any] | None = None
    started_at: datetime | None = None
    expires_at: datetime | None = None


def require_configuration():
    if not SUPABASE_URL or not SUPABASE_ANON_KEY:
        raise HTTPException(
            status_code=503,
            detail="Supabase configuration is missing."
        )


async def get_authenticated_user(authorization: str | None):
    require_configuration()

    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(
            status_code=401,
            detail="A valid student access token is required."
        )

    headers = {
        "apikey": SUPABASE_ANON_KEY,
        "Authorization": authorization,
    }

    async with httpx.AsyncClient(timeout=20) as client:
        try:
            response = await client.get(
                f"{SUPABASE_URL}/auth/v1/user",
                headers=headers,
            )
        except httpx.RequestError:
            raise HTTPException(
                status_code=502,
                detail="Could not connect to Supabase."
            )

    if response.status_code != 200:
        raise HTTPException(
            status_code=401,
            detail="Your session is invalid or has expired."
        )

    user = response.json()

    if not user.get("id"):
        raise HTTPException(
            status_code=401,
            detail="Unable to identify the authenticated student."
        )

    return user


async def supabase_request(method: str, endpoint: str, token: str, **kwargs):
    require_configuration()

    headers = {
        "apikey": SUPABASE_ANON_KEY,
        "Authorization": token,
        "Content-Type": "application/json",
    }

    extra_headers = kwargs.pop("headers", {})
    headers.update(extra_headers)

    async with httpx.AsyncClient(timeout=30) as client:
        try:
            response = await client.request(
                method,
                f"{SUPABASE_URL}/rest/v1/{endpoint}",
                headers=headers,
                **kwargs,
            )
        except httpx.RequestError:
            raise HTTPException(
                status_code=502,
                detail="Database connection failed."
            )

    if response.status_code >= 400:
        try:
            error = response.json()
        except ValueError:
            error = response.text

        raise HTTPException(
            status_code=response.status_code,
            detail=error,
        )

    if not response.content:
        return None

    return response.json()


@app.get("/")
async def root():
    return {
        "service": "ScoreWise API",
        "status": "online",
        "docs": "/docs",
    }


@app.get("/health")
async def health():
    configured = bool(SUPABASE_URL and SUPABASE_ANON_KEY)

    return {
        "service": "scorewise-api",
        "status": "ready" if configured else "needs_configuration",
    }


@app.get("/api/exams/active")
async def get_active_exam(
    authorization: str | None = Header(default=None),
):
    await get_authenticated_user(authorization)

    return await supabase_request(
        "GET",
        "exam_attempts",
        authorization,
        params={
            "select": "*",
            "status": "eq.in_progress",
            "order": "updated_at.desc",
            "limit": "1",
        },
    )


@app.put("/api/exams/{attempt_id}")
async def save_exam(
    attempt_id: UUID,
    attempt: ExamAttempt,
    authorization: str | None = Header(default=None),
):
    user = await get_authenticated_user(authorization)

    now = datetime.now(timezone.utc).isoformat()

    payload = {
        "id": str(attempt_id),
        "user_id": user["id"],
        "exam": attempt.exam,
        "status": attempt.status,
        "result": attempt.result,
        "started_at": (
            attempt.started_at.isoformat()
            if attempt.started_at
            else now
        ),
        "expires_at": (
            attempt.expires_at.isoformat()
            if attempt.expires_at
            else None
        ),
        "updated_at": now,
    }

    return await supabase_request(
        "POST",
        "exam_attempts?on_conflict=id",
        authorization,
        json=payload,
        headers={
            "Prefer": "resolution=merge-duplicates,return=representation"
        },
    )


@app.get("/api/exams/history")
async def get_exam_history(
    authorization: str | None = Header(default=None),
):
    await get_authenticated_user(authorization)

    return await supabase_request(
        "GET",
        "exam_attempts",
        authorization,
        params={
            "select": "*",
            "status": "eq.completed",
            "order": "updated_at.desc",
        },
    )
