"""Pydantic input and response models for CivicConnect."""

from typing import Any, Dict, List, Literal, Optional
from pydantic import BaseModel, Field, field_validator


class CitizenProfile(BaseModel):
    """Citizen socio-demographic input for rule-based eligibility screening."""

    age: Optional[int] = Field(default=None, ge=0, le=120, description="Age in years")
    gender: Optional[str] = Field(default=None, description="Gender")
    state: Optional[str] = Field(default=None, description="State or Union Territory")
    district: Optional[str] = Field(default=None, description="District name")
    annual_income: Optional[float] = Field(
        default=None, ge=0, description="Annual family income in INR"
    )
    occupation: Optional[str] = Field(default=None, description="Primary occupation")
    residence: Optional[str] = Field(
        default=None, description="Rural or Urban residence"
    )
    category: Optional[str] = Field(
        default=None, description="Social category (General, OBC, SC, ST, EWS)"
    )

    @field_validator(
        "gender",
        "state",
        "district",
        "occupation",
        "residence",
        "category",
        mode="before",
    )
    @classmethod
    def normalize_blank_strings(cls, value: Any) -> Optional[str]:
        """Convert blank or whitespace-only strings to None."""
        if value is None:
            return None
        if isinstance(value, str):
            stripped = value.strip()
            return stripped if stripped else None
        return str(value)


class SchemeEvaluation(BaseModel):
    """Result of evaluating a citizen profile against a single scheme."""

    scheme_id: int
    scheme: str
    scheme_te: str = ""
    scheme_hi: str = ""
    category_tag: str = ""
    category_tag_te: str = ""
    category_tag_hi: str = ""
    region: str = "All India"
    description: str = ""
    description_te: str = ""
    description_hi: str = ""
    status: str
    matched_conditions: List[str]
    matched_conditions_te: List[str]
    matched_conditions_hi: List[str] = []
    failed_conditions: List[str]
    failed_conditions_te: List[str]
    failed_conditions_hi: List[str] = []
    missing_information: List[str]
    missing_information_te: List[str]
    missing_information_hi: List[str] = []
    manual_verification_notes: List[str] = []
    manual_verification_notes_te: List[str] = []
    manual_verification_notes_hi: List[str] = []
    benefits: List[str] = []
    benefits_te: List[str] = []
    benefits_hi: List[str] = []
    documents: List[str] = []
    documents_te: List[str] = []
    documents_hi: List[str] = []
    official_url: str
    source_url: str
    last_verified: Optional[str] = None


class RegisterRequest(BaseModel):
    """Payload to register a new citizen account."""

    full_name: str = Field(..., min_length=2, max_length=100)
    email: str = Field(..., min_length=3, max_length=120)
    phone: Optional[str] = Field(default=None, max_length=24)
    password: str = Field(..., min_length=6, max_length=128)
    state: Optional[str] = Field(default=None)

    @field_validator("full_name", "email", "phone", "state", mode="before")
    @classmethod
    def strip_text(cls, value: Any) -> Optional[str]:
        if value is None:
            return None
        stripped = str(value).strip()
        return stripped if stripped else None


class LoginRequest(BaseModel):
    """Payload to sign in to an existing citizen account."""

    email: str = Field(..., min_length=3, max_length=120)
    password: str = Field(..., min_length=1, max_length=128)


class UserPublic(BaseModel):
    """Public user representation returned by auth endpoints."""

    id: int
    full_name: str
    email: str
    phone: Optional[str] = None
    state: Optional[str] = None
    last_profile: Optional[Dict[str, Any]] = None
    created_at: Optional[str] = None


class AuthResponse(BaseModel):
    """Response payload returned after successful registration or login."""

    token: str
    user: UserPublic


class SendResultsRequest(BaseModel):
    """Request payload to send eligibility results via Email, WhatsApp, or SMS."""

    channel: Literal["email", "whatsapp", "sms"]
    recipient: Optional[str] = Field(default=None, max_length=160)
    language: Literal["en", "te", "hi"] = "en"
    profile: CitizenProfile
    results: Optional[List[SchemeEvaluation]] = None


class SendResultsResponse(BaseModel):
    """Response payload describing delivery status and shareable fallback link."""

    notification_id: Optional[int] = None
    channel: str
    recipient: str
    delivered: bool
    status: str
    detail: str
    subject: Optional[str] = None
    message_preview: str
    fallback_url: Optional[str] = None


class EligibilityResponse(BaseModel):
    """Response payload returned by POST /api/check-eligibility."""

    citizen_id: Optional[int]
    profile: CitizenProfile
    summary: Dict[str, int]
    results: List[SchemeEvaluation]
    disclaimer: str
