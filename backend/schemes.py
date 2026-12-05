"""Scheme loading from JSON catalogue and retrieval from SQLite."""

import json
from pathlib import Path
from typing import Any, Dict, List, Optional

from database import get_connection

DATA_PATH = Path(__file__).resolve().parent / "data" / "schemes.json"


def _row_to_scheme(row: Any) -> Dict[str, Any]:
    """Deserialize a SQLite scheme row into a structured Python dictionary."""
    translations = json.loads(row["translations"]) if row["translations"] else {}
    return {
        "id": row["id"],
        "name": row["name"],
        "name_te": translations.get("name_te", row["name"]),
        "name_hi": translations.get("name_hi", row["name"]),
        "category_tag": row["category_tag"] or "",
        "category_tag_te": translations.get("category_tag_te", row["category_tag"] or ""),
        "category_tag_hi": translations.get("category_tag_hi", row["category_tag"] or ""),
        "region": row["region"] or "All India",
        "description": row["description"],
        "description_te": translations.get("description_te", row["description"]),
        "description_hi": translations.get("description_hi", row["description"]),
        "eligibility_rules": json.loads(row["eligibility_rules"]),
        "benefits": json.loads(row["benefits"]),
        "benefits_te": translations.get("benefits_te", json.loads(row["benefits"])),
        "benefits_hi": translations.get("benefits_hi", json.loads(row["benefits"])),
        "documents": json.loads(row["documents"]),
        "documents_te": translations.get("documents_te", json.loads(row["documents"])),
        "documents_hi": translations.get("documents_hi", json.loads(row["documents"])),
        "official_url": row["official_url"],
        "source_url": row["source_url"],
        "last_verified": row["last_verified"],
        "exceptions": row["exceptions"] or "",
    }


def load_schemes_from_json(json_path: Path = DATA_PATH) -> int:
    """Load schemes from schemes.json into SQLite on startup and return count."""
    with open(json_path, "r", encoding="utf-8") as file:
        schemes_data = json.load(file)

    with get_connection() as conn:
        cursor = conn.cursor()
        scheme_ids = [item["id"] for item in schemes_data]
        if scheme_ids:
            placeholders = ",".join("?" for _ in scheme_ids)
            cursor.execute(
                f"DELETE FROM schemes WHERE id NOT IN ({placeholders})", scheme_ids
            )
        else:
            cursor.execute("DELETE FROM schemes")

        for scheme in schemes_data:
            translations = {
                "name_te": scheme.get("name_te", ""),
                "category_tag_te": scheme.get("category_tag_te", ""),
                "description_te": scheme.get("description_te", ""),
                "benefits_te": scheme.get("benefits_te", []),
                "documents_te": scheme.get("documents_te", []),
                "name_hi": scheme.get("name_hi", ""),
                "category_tag_hi": scheme.get("category_tag_hi", ""),
                "description_hi": scheme.get("description_hi", ""),
                "benefits_hi": scheme.get("benefits_hi", []),
                "documents_hi": scheme.get("documents_hi", []),
            }
            cursor.execute(
                """
                INSERT INTO schemes (
                    id, name, description, eligibility_rules, benefits, documents,
                    official_url, source_url, last_verified, region, category_tag,
                    exceptions, translations
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                ON CONFLICT(id) DO UPDATE SET
                    name = excluded.name,
                    description = excluded.description,
                    eligibility_rules = excluded.eligibility_rules,
                    benefits = excluded.benefits,
                    documents = excluded.documents,
                    official_url = excluded.official_url,
                    source_url = excluded.source_url,
                    last_verified = excluded.last_verified,
                    region = excluded.region,
                    category_tag = excluded.category_tag,
                    exceptions = excluded.exceptions,
                    translations = excluded.translations
                """,
                (
                    scheme["id"],
                    scheme["name"],
                    scheme["description"],
                    json.dumps(scheme.get("eligibility_rules", {}), ensure_ascii=False),
                    json.dumps(scheme.get("benefits", []), ensure_ascii=False),
                    json.dumps(scheme.get("documents", []), ensure_ascii=False),
                    scheme["official_url"],
                    scheme["source_url"],
                    scheme.get("last_verified"),
                    scheme.get("region", "All India"),
                    scheme.get("category_tag", ""),
                    scheme.get("exceptions", ""),
                    json.dumps(translations, ensure_ascii=False),
                ),
            )
        conn.commit()
    return len(schemes_data)


def get_all_schemes() -> List[Dict[str, Any]]:
    """Return all schemes ordered by ID from SQLite."""
    with get_connection() as conn:
        rows = conn.execute("SELECT * FROM schemes ORDER BY id ASC").fetchall()
        return [_row_to_scheme(row) for row in rows]


def get_scheme_by_id(scheme_id: int) -> Optional[Dict[str, Any]]:
    """Return a single scheme by ID, or None if not found."""
    with get_connection() as conn:
        row = conn.execute(
            "SELECT * FROM schemes WHERE id = ?", (scheme_id,)
        ).fetchone()
        return _row_to_scheme(row) if row else None
