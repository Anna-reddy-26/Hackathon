"""FastAPI application entry point for CivicConnect MVP."""

from contextlib import asynccontextmanager
from pathlib import Path
from typing import Any, Dict, List, Optional

from fastapi import FastAPI, Header, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from database import (
    authenticate_user,
    create_session,
    delete_session,
    get_user_by_token,
    init_db,
    log_notification,
    register_user,
    save_citizen,
    save_user_profile,
)
from eligibility import evaluate_all_schemes
from models import (
    AuthResponse,
    CitizenProfile,
    EligibilityResponse,
    LoginRequest,
    RegisterRequest,
    SendResultsRequest,
    SendResultsResponse,
    UserPublic,
)
from schemes import get_all_schemes, get_scheme_by_id, load_schemes_from_json
from notifications import dispatch_notification

FRONTEND_DIR = Path(__file__).resolve().parent.parent / "frontend"


def _extract_bearer_token(authorization: Optional[str]) -> Optional[str]:
    """Extract bearer token from Authorization header."""
    if not authorization:
        return None
    parts = authorization.strip().split(" ", 1)
    if len(parts) == 2 and parts[0].lower() == "bearer":
        return parts[1].strip()
    return authorization.strip() or None


@asynccontextmanager
async def lifespan(_app: FastAPI):
    """Initialize SQLite schema and sync schemes.json on startup."""
    init_db()
    load_schemes_from_json()
    yield


app = FastAPI(
    title="CivicConnect API",
    description="Hyper-Local Civic & Welfare Navigator — Rule-based scheme eligibility screening API.",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/health")
def health_check() -> Dict[str, str]:
    """Return service health status."""
    return {"status": "ok"}


@app.post("/api/auth/register", response_model=AuthResponse)
def auth_register(payload: RegisterRequest) -> AuthResponse:
    """Register a new citizen account and return a session token."""
    try:
        user = register_user(
            full_name=payload.full_name,
            email=payload.email,
            password=payload.password,
            state=payload.state,
            phone=payload.phone,
        )
    except ValueError as exc:
        raise HTTPException(status_code=409, detail=str(exc)) from exc

    token = create_session(user["id"])
    return AuthResponse(token=token, user=UserPublic(**user))


@app.post("/api/auth/login", response_model=AuthResponse)
def auth_login(payload: LoginRequest) -> AuthResponse:
    """Authenticate an existing citizen account and return a session token."""
    user = authenticate_user(email=payload.email, password=payload.password)
    if not user:
        raise HTTPException(status_code=401, detail="Invalid email/username or password.")

    token = create_session(user["id"])
    return AuthResponse(token=token, user=UserPublic(**user))


@app.post("/api/auth/logout")
def auth_logout(authorization: Optional[str] = Header(default=None)) -> Dict[str, str]:
    """Invalidate the active session token."""
    token = _extract_bearer_token(authorization)
    if token:
        delete_session(token)
    return {"status": "logged_out"}


@app.get("/api/auth/me", response_model=UserPublic)
def auth_me(authorization: Optional[str] = Header(default=None)) -> UserPublic:
    """Return the currently signed-in citizen profile."""
    token = _extract_bearer_token(authorization)
    user = get_user_by_token(token) if token else None
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated.")
    return UserPublic(**user)


@app.get("/api/schemes")
def list_schemes() -> List[Dict[str, Any]]:
    """Fetch all verified welfare schemes from SQLite."""
    return get_all_schemes()


@app.get("/api/schemes/{scheme_id}")
def get_scheme(scheme_id: int) -> Dict[str, Any]:
    """Fetch detailed information for a single welfare scheme."""
    scheme = get_scheme_by_id(scheme_id)
    if not scheme:
        raise HTTPException(status_code=404, detail=f"Scheme {scheme_id} not found")
    return scheme


@app.post("/api/check-eligibility", response_model=EligibilityResponse)
def check_citizen_eligibility(
    profile: CitizenProfile,
    authorization: Optional[str] = Header(default=None),
) -> EligibilityResponse:
    """Validate citizen profile, store it in SQLite, and evaluate scheme rules."""
    profile_dict = profile.model_dump()
    citizen_id = save_citizen(profile_dict)

    token = _extract_bearer_token(authorization)
    if token:
        user = get_user_by_token(token)
        if user:
            save_user_profile(user["id"], profile_dict)

    schemes = get_all_schemes()
    results, summary = evaluate_all_schemes(profile_dict, schemes)

    return EligibilityResponse(
        citizen_id=citizen_id,
        profile=profile,
        summary=summary,
        results=results,
        disclaimer=(
            "CivicConnect provides indicative screening based on publicly available scheme rules. "
            "Results do not constitute official approval—please verify eligibility and apply "
            "through the relevant government department or official portal."
        ),
    )


@app.post("/api/send-results", response_model=SendResultsResponse)
def send_results(
    payload: SendResultsRequest,
    authorization: Optional[str] = Header(default=None),
) -> SendResultsResponse:
    """Send or prepare the current eligibility summary for the selected channel."""
    token = _extract_bearer_token(authorization)
    user = get_user_by_token(token) if token else None
    recipient = payload.recipient
    if payload.channel == "email" and user:
        # Signed-in citizens receive results at their verified account address.
        recipient = user["email"]
    if not recipient:
        raise HTTPException(status_code=400, detail="Please provide a recipient address or mobile number.")

    profile_dict = payload.profile.model_dump()
    results, _summary = evaluate_all_schemes(profile_dict, get_all_schemes())
    try:
        outcome = dispatch_notification(
            channel=payload.channel,
            recipient=recipient,
            profile=profile_dict,
            evaluations=[item.model_dump() if hasattr(item, "model_dump") else item for item in results],
            lang=payload.language,
        )
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc

    notification_id = log_notification(
        channel=outcome["channel"],
        recipient=outcome["recipient"],
        subject=outcome.get("subject"),
        message=outcome["message_preview"],
        status=outcome["status"],
        provider_detail=outcome["detail"],
        user_id=user["id"] if user else None,
    )
    return SendResultsResponse(notification_id=notification_id, **outcome)


if FRONTEND_DIR.exists():
    app.mount("/", StaticFiles(directory=str(FRONTEND_DIR), html=True), name="frontend")
