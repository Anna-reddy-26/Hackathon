"""SQLite database setup and helper operations for CivicConnect."""

import hashlib
import hmac
import json
import os
import secrets
import sqlite3
from pathlib import Path
from typing import Any, Dict, Optional

BASE_DIR = Path(__file__).resolve().parent
DB_PATH = Path(
    os.getenv("CIVICCONNECT_DB_PATH", str(BASE_DIR / "civicconnect.db"))
).expanduser()


def get_connection() -> sqlite3.Connection:
    """Return a SQLite connection with row factory enabled."""
    DB_PATH.parent.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db() -> None:
    """Create citizens, schemes, users, and sessions tables if they do not exist."""
    with get_connection() as conn:
        cursor = conn.cursor()
        cursor.execute(
            """
            CREATE TABLE IF NOT EXISTS citizens (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                age INTEGER,
                gender TEXT,
                state TEXT,
                district TEXT,
                annual_income REAL,
                occupation TEXT,
                residence TEXT,
                category TEXT,
                created_at TEXT DEFAULT CURRENT_TIMESTAMP
            )
            """
        )
        cursor.execute(
            """
            CREATE TABLE IF NOT EXISTS schemes (
                id INTEGER PRIMARY KEY,
                name TEXT NOT NULL,
                description TEXT NOT NULL,
                eligibility_rules TEXT NOT NULL,
                benefits TEXT NOT NULL,
                documents TEXT NOT NULL,
                official_url TEXT NOT NULL,
                source_url TEXT NOT NULL,
                last_verified TEXT,
                region TEXT,
                category_tag TEXT,
                exceptions TEXT,
                translations TEXT
            )
            """
        )
        cursor.execute(
            """
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                full_name TEXT NOT NULL,
                email TEXT NOT NULL UNIQUE,
                phone TEXT,
                password_hash TEXT NOT NULL,
                state TEXT,
                last_profile TEXT,
                created_at TEXT DEFAULT CURRENT_TIMESTAMP
            )
            """
        )
        # Safely migrate existing users table if phone column is missing
        user_cols = {
            row["name"] for row in cursor.execute("PRAGMA table_info(users)").fetchall()
        }
        if "phone" not in user_cols:
            cursor.execute("ALTER TABLE users ADD COLUMN phone TEXT")

        cursor.execute(
            """
            CREATE TABLE IF NOT EXISTS sessions (
                token TEXT PRIMARY KEY,
                user_id INTEGER NOT NULL,
                created_at TEXT DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
            )
            """
        )
        cursor.execute(
            """
            CREATE TABLE IF NOT EXISTS notifications (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                user_id INTEGER,
                channel TEXT NOT NULL,
                recipient TEXT NOT NULL,
                subject TEXT,
                message TEXT NOT NULL,
                status TEXT NOT NULL,
                provider_detail TEXT,
                created_at TEXT DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
            )
            """
        )
        conn.commit()


def _hash_password(password: str, salt: Optional[str] = None) -> str:
    """Hash a password using PBKDF2-HMAC-SHA256 with a random salt."""
    salt_hex = salt or secrets.token_hex(16)
    digest = hashlib.pbkdf2_hmac(
        "sha256", password.encode("utf-8"), salt_hex.encode("utf-8"), 120_000
    ).hex()
    return f"{salt_hex}${digest}"


def _verify_password(password: str, stored_hash: str) -> bool:
    """Verify a plaintext password against a stored salt$digest hash."""
    if "$" not in stored_hash:
        return False
    salt_hex, _ = stored_hash.split("$", 1)
    candidate = _hash_password(password, salt_hex)
    return hmac.compare_digest(candidate, stored_hash)


def _row_to_user(row: sqlite3.Row) -> Dict[str, Any]:
    """Convert a SQLite user row to a public dictionary without password_hash."""
    last_profile = None
    if row["last_profile"]:
        try:
            last_profile = json.loads(row["last_profile"])
        except json.JSONDecodeError:
            last_profile = None
    return {
        "id": row["id"],
        "full_name": row["full_name"],
        "email": row["email"],
        "phone": row["phone"] if "phone" in row.keys() else None,
        "state": row["state"],
        "last_profile": last_profile,
        "created_at": row["created_at"],
    }


def register_user(
    full_name: str,
    email: str,
    password: str,
    state: Optional[str] = None,
    phone: Optional[str] = None,
) -> Dict[str, Any]:
    """Create a new citizen user account; raise ValueError on duplicate email."""
    normalized_email = email.strip().lower()
    normalized_phone = phone.strip() if phone and phone.strip() else None
    password_hash = _hash_password(password)
    with get_connection() as conn:
        cursor = conn.cursor()
        existing = cursor.execute(
            "SELECT id FROM users WHERE email = ?", (normalized_email,)
        ).fetchone()
        if existing:
            raise ValueError("An account with this email or mobile identifier already exists.")
        cursor.execute(
            """
            INSERT INTO users (full_name, email, phone, password_hash, state)
            VALUES (?, ?, ?, ?, ?)
            """,
            (full_name.strip(), normalized_email, normalized_phone, password_hash, state),
        )
        conn.commit()
        user_id = cursor.lastrowid
        row = cursor.execute("SELECT * FROM users WHERE id = ?", (user_id,)).fetchone()
        return _row_to_user(row)


def authenticate_user(email: str, password: str) -> Optional[Dict[str, Any]]:
    """Validate login credentials and return public user dict if valid."""
    normalized_email = email.strip().lower()
    with get_connection() as conn:
        row = conn.execute(
            "SELECT * FROM users WHERE email = ?", (normalized_email,)
        ).fetchone()
        if not row or not _verify_password(password, row["password_hash"]):
            return None
        return _row_to_user(row)


def create_session(user_id: int) -> str:
    """Create and persist a random bearer session token for a user."""
    token = secrets.token_urlsafe(32)
    with get_connection() as conn:
        conn.execute(
            "INSERT INTO sessions (token, user_id) VALUES (?, ?)", (token, user_id)
        )
        conn.commit()
    return token


def get_user_by_token(token: str) -> Optional[Dict[str, Any]]:
    """Return the authenticated user associated with a session token, or None."""
    if not token:
        return None
    with get_connection() as conn:
        row = conn.execute(
            """
            SELECT u.* FROM users u
            INNER JOIN sessions s ON s.user_id = u.id
            WHERE s.token = ?
            """,
            (token,),
        ).fetchone()
        return _row_to_user(row) if row else None


def delete_session(token: str) -> None:
    """Invalidate a session token on logout."""
    if not token:
        return
    with get_connection() as conn:
        conn.execute("DELETE FROM sessions WHERE token = ?", (token,))
        conn.commit()


def save_user_profile(user_id: int, profile: Dict[str, Any]) -> None:
    """Persist the signed-in citizen's latest profile snapshot."""
    with get_connection() as conn:
        conn.execute(
            "UPDATE users SET last_profile = ? WHERE id = ?",
            (json.dumps(profile, ensure_ascii=False), user_id),
        )
        conn.commit()


def log_notification(
    channel: str,
    recipient: str,
    subject: Optional[str],
    message: str,
    status: str,
    provider_detail: str,
    user_id: Optional[int] = None,
) -> Optional[int]:
    """Persist an outbound notification attempt or prepared fallback in SQLite."""
    with get_connection() as conn:
        cursor = conn.cursor()
        cursor.execute(
            """
            INSERT INTO notifications (
                user_id, channel, recipient, subject, message, status, provider_detail
            ) VALUES (?, ?, ?, ?, ?, ?, ?)
            """,
            (user_id, channel, recipient, subject, message, status, provider_detail),
        )
        conn.commit()
        return cursor.lastrowid


def save_citizen(profile: Dict[str, Any]) -> Optional[int]:
    """Persist a non-sensitive citizen profile snapshot and return its row ID."""
    with get_connection() as conn:
        cursor = conn.cursor()
        cursor.execute(
            """
            INSERT INTO citizens (
                age, gender, state, district, annual_income, occupation, residence, category
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                profile.get("age"),
                profile.get("gender"),
                profile.get("state"),
                profile.get("district"),
                profile.get("annual_income"),
                profile.get("occupation"),
                profile.get("residence"),
                profile.get("category"),
            ),
        )
        conn.commit()
        return cursor.lastrowid
