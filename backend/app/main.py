
import os
import json
import hmac
import hashlib
import base64
from datetime import datetime, timezone, timedelta
from typing import Any, Literal
from uuid import UUID, uuid4

import httpx
from fastapi import FastAPI, Header, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel


# ============================================================
# CONFIGURATION
# ============================================================

SUPABASE_URL = os.getenv("SUPABASE_URL", "").rstrip("/")
SUPABASE_ANON_KEY = os.getenv("SUPABASE_ANON_KEY", "")
SUPABASE_SERVICE_ROLE_KEY = os.getenv("SUPABASE_SERVICE_ROLE_KEY", "")

ADMIN_USERNAME = os.getenv("ADMIN_USERNAME", "")
ADMIN_PASSWORD = os.getenv("ADMIN_PASSWORD", "")
ADMIN_SESSION_SECRET = os.getenv("ADMIN_SESSION_SECRET", "")

ADMIN_SESSION_HOURS = 12


app = FastAPI(
    title="ScoreWise API",
    description="Backend API for the ScoreWise CBT Portal",
    version="2.0.0",
)

allowed_origins = [
    origin.strip()
    for origin in os.getenv(
        "FRONTEND_ORIGINS",
        "https://scorewise-cbt-portal.vercel.app,https://scorewise-cbt-portal.netlify.app"
    ).split(",")
    if origin.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=False,
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allow_headers=["Authorization", "Content-Type", "apikey"],
)


# ============================================================
# MODELS
# ============================================================

class ExamAttempt(BaseModel):
    exam: dict[str, Any]
    status: Literal["in_progress", "completed", "abandoned"] = "in_progress"
    result: dict[str, Any] | None = None
    started_at: datetime | None = None
    expires_at: datetime | None = None


class AdminLogin(BaseModel):
    username: str
    password: str


# ============================================================
# CONFIGURATION CHECKS
# ============================================================

def require_configuration():
    if not SUPABASE_URL or not SUPABASE_ANON_KEY:
        raise HTTPException(
            status_code=503,
            detail="Supabase configuration is missing."
        )


def require_admin_configuration():
    require_configuration()

    if not SUPABASE_SERVICE_ROLE_KEY:
        raise HTTPException(
            status_code=503,
            detail="Admin database configuration is missing."
        )

    if not ADMIN_USERNAME or not ADMIN_PASSWORD or not ADMIN_SESSION_SECRET:
        raise HTTPException(
            status_code=503,
            detail="Admin authentication configuration is missing."
        )


# ============================================================
# STUDENT AUTHENTICATION
# ============================================================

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


# ============================================================
# SUPABASE DATABASE HELPERS
# ============================================================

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


async def admin_supabase_request(method: str, endpoint: str, **kwargs):
    require_admin_configuration()

    headers = {
        "apikey": SUPABASE_SERVICE_ROLE_KEY,
        "Authorization": f"Bearer {SUPABASE_SERVICE_ROLE_KEY}",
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
                detail="Admin database connection failed."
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


# ============================================================
# ADMIN SESSION TOKEN
# ============================================================

def encode_token(payload: dict) -> str:
    raw = json.dumps(payload, separators=(",", ":")).encode()
    encoded = base64.urlsafe_b64encode(raw).decode().rstrip("=")

    signature = hmac.new(
        ADMIN_SESSION_SECRET.encode(),
        encoded.encode(),
        hashlib.sha256,
    ).digest()

    signature_encoded = (
        base64.urlsafe_b64encode(signature).decode().rstrip("=")
    )

    return f"{encoded}.{signature_encoded}"


def decode_token(token: str) -> dict:
    try:
        encoded, supplied_signature = token.split(".", 1)

        expected_signature = hmac.new(
            ADMIN_SESSION_SECRET.encode(),
            encoded.encode(),
            hashlib.sha256,
        ).digest()

        supplied_bytes = base64.urlsafe_b64decode(
            supplied_signature + "=" * (-len(supplied_signature) % 4)
        )

        if not hmac.compare_digest(expected_signature, supplied_bytes):
            raise ValueError("Invalid signature")

        raw = base64.urlsafe_b64decode(
            encoded + "=" * (-len(encoded) % 4)
        )

        payload = json.loads(raw)

        if int(payload.get("exp", 0)) <= int(datetime.now(timezone.utc).timestamp()):
            raise ValueError("Expired token")

        return payload

    except Exception:
        raise HTTPException(
            status_code=401,
            detail="Admin session is invalid or has expired."
        )


async def get_admin_session(authorization: str | None):
    require_admin_configuration()

    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(
            status_code=401,
            detail="Admin authentication is required."
        )

    token = authorization.split(" ", 1)[1]
    payload = decode_token(token)

    session_id = payload.get("sid")
    username = payload.get("username")

    if not session_id or username != ADMIN_USERNAME:
        raise HTTPException(
            status_code=401,
            detail="Invalid admin session."
        )

    sessions = await admin_supabase_request(
        "GET",
        "admin_sessions",
        params={
            "select": "id,username,expires_at,revoked_at",
            "id": f"eq.{session_id}",
            "username": f"eq.{ADMIN_USERNAME}",
            "revoked_at": "is.null",
            "expires_at": f"gt.{datetime.now(timezone.utc).isoformat()}",
            "limit": "1",
        },
    )

    if not sessions:
        raise HTTPException(
            status_code=401,
            detail="Admin session has expired or been revoked."
        )

    return sessions[0]


# ============================================================
# GENERAL API ENDPOINTS
# ============================================================

@app.get("/")
async def root():
    return {
        "service": "ScoreWise API",
        "status": "online",
        "version": "2.0.0",
        "docs": "/docs",
    }


@app.get("/health")
async def health():
    configured = bool(SUPABASE_URL and SUPABASE_ANON_KEY)

    return {
        "service": "scorewise-api",
        "status": "ready" if configured else "needs_configuration",
    }


# ============================================================
# STUDENT EXAM ENDPOINTS
# ============================================================

@app.get("/api/exams/active")
async def get_active_exam(
    authorization: str | None = Header(default=None),
):
    user = await get_authenticated_user(authorization)

    return await supabase_request(
        "GET",
        "exam_attempts",
        authorization,
        params={
            "select": "*",
            "user_id": f"eq.{user['id']}",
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


@app.post("/api/exams/{attempt_id}/heartbeat")
async def exam_heartbeat(
    attempt_id: UUID,
    authorization: str | None = Header(default=None),
):
    user = await get_authenticated_user(authorization)

    return await supabase_request(
        "PATCH",
        "exam_attempts",
        authorization,
        params={
            "id": f"eq.{attempt_id}",
            "user_id": f"eq.{user['id']}",
            "status": "eq.in_progress",
        },
        json={
            "updated_at": datetime.now(timezone.utc).isoformat()
        },
        headers={
            "Prefer": "return=representation"
        },
    )


@app.get("/api/exams/history")
async def get_exam_history(
    authorization: str | None = Header(default=None),
):
    user = await get_authenticated_user(authorization)

    return await supabase_request(
        "GET",
        "exam_attempts",
        authorization,
        params={
            "select": "*",
            "user_id": f"eq.{user['id']}",
            "status": "eq.completed",
            "order": "updated_at.desc",
        },
    )


# ============================================================
# INDEPENDENT ADMIN AUTHENTICATION
# ============================================================

@app.post("/api/admin/login")
async def admin_login(credentials: AdminLogin):
    require_admin_configuration()

    username_valid = hmac.compare_digest(
        credentials.username.encode(),
        ADMIN_USERNAME.encode(),
    )

    password_valid = hmac.compare_digest(
        credentials.password.encode(),
        ADMIN_PASSWORD.encode(),
    )

    if not username_valid or not password_valid:
        raise HTTPException(
            status_code=401,
            detail="Incorrect admin username or password."
        )

    now = datetime.now(timezone.utc)
    expires_at = now + timedelta(hours=ADMIN_SESSION_HOURS)
    session_id = str(uuid4())

    await admin_supabase_request(
        "POST",
        "admin_sessions",
        json={
            "id": session_id,
            "username": ADMIN_USERNAME,
            "expires_at": expires_at.isoformat(),
        },
        headers={
            "Prefer": "return=minimal"
        },
    )

    access_token = encode_token({
        "sid": session_id,
        "username": ADMIN_USERNAME,
        "exp": int(expires_at.timestamp()),
    })

    return {
        "authenticated": True,
        "username": ADMIN_USERNAME,
        "access_token": access_token,
        "token_type": "bearer",
        "expires_at": expires_at.isoformat(),
    }


@app.get("/api/admin/me")
async def admin_me(
    authorization: str | None = Header(default=None),
):
    session = await get_admin_session(authorization)

    return {
        "authenticated": True,
        "username": session["username"],
        "expires_at": session["expires_at"],
    }


@app.post("/api/admin/logout")
async def admin_logout(
    authorization: str | None = Header(default=None),
):
    session = await get_admin_session(authorization)

    await admin_supabase_request(
        "PATCH",
        "admin_sessions",
        params={
            "id": f"eq.{session['id']}",
            "revoked_at": "is.null",
        },
        json={
            "revoked_at": datetime.now(timezone.utc).isoformat()
        },
        headers={
            "Prefer": "return=minimal"
        },
    )

    return {
        "success": True,
        "message": "Admin session ended."
    }


# ============================================================
# ADMIN DASHBOARD DATA
# ============================================================

async def get_registered_student_count():
    total = 0
    page = 1
    per_page = 1000

    while True:
        require_admin_configuration()

        headers = {
            "apikey": SUPABASE_SERVICE_ROLE_KEY,
            "Authorization": f"Bearer {SUPABASE_SERVICE_ROLE_KEY}",
        }

        async with httpx.AsyncClient(timeout=30) as client:
            try:
                response = await client.get(
                    f"{SUPABASE_URL}/auth/v1/admin/users",
                    headers=headers,
                    params={
                        "page": page,
                        "per_page": per_page,
                    },
                )
            except httpx.RequestError:
                raise HTTPException(
                    status_code=502,
                    detail="Could not retrieve registered students."
                )

        if response.status_code >= 400:
            raise HTTPException(
                status_code=response.status_code,
                detail="Could not retrieve registered students."
            )

        data = response.json()
        users = data.get("users", [])

        total += len(users)

        if len(users) < per_page:
            break

        page += 1

    return total


@app.get("/api/admin/dashboard")
async def admin_dashboard(
    authorization: str | None = Header(default=None),
):
    await get_admin_session(authorization)

    now = datetime.now(timezone.utc)
    active_cutoff = (now - timedelta(seconds=120)).isoformat()
    completed_cutoff = (now - timedelta(hours=24)).isoformat()

    active_attempts = await admin_supabase_request(
        "GET",
        "exam_attempts",
        params={
            "select": "id,user_id,status,started_at,updated_at,exam",
            "status": "eq.in_progress",
            "updated_at": f"gt.{active_cutoff}",
            "order": "updated_at.desc",
            "limit": "1000",
        },
    )

    completed_attempts = await admin_supabase_request(
        "GET",
        "exam_attempts",
        params={
            "select": "id,user_id,status,started_at,updated_at,result,exam",
            "status": "eq.completed",
            "updated_at": f"gt.{completed_cutoff}",
            "order": "updated_at.desc",
            "limit": "1000",
        },
    )

    total_students = await get_registered_student_count()

    activity = active_attempts + completed_attempts
    activity.sort(
        key=lambda item: item.get("updated_at") or "",
        reverse=True,
    )

    recent_activity = activity[:20]

    return {
        "total_students": total_students,
        "currently_taking_exams": len(active_attempts),
        "completed_exams_last_24_hours": len(completed_attempts),
        "recent_activity": recent_activity,
        "generated_at": now.isoformat(),
    }
