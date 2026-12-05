"""Rule-based eligibility matching engine for CivicConnect."""

from typing import Any, Dict, List, Tuple


STATUS_PRIORITY = {
    "potential_match": 0,
    "needs_information": 1,
    "not_matching": 2,
}


def _format_inr(amount: float) -> str:
    """Format a rupee limit cleanly for human-readable messages."""
    return f"₹{int(amount):,}"


def _evaluate_age(
    citizen: Dict[str, Any],
    rules: Dict[str, Any],
    matched: List[str],
    matched_te: List[str],
    matched_hi: List[str],
    failed: List[str],
    failed_te: List[str],
    failed_hi: List[str],
    missing: List[str],
    missing_te: List[str],
    missing_hi: List[str],
) -> bool:
    """Evaluate min_age, max_age, and universal_age_override. Return True if universal override met."""
    min_age = rules.get("min_age")
    max_age = rules.get("max_age")
    universal_age = rules.get("universal_age_override")
    age = citizen.get("age")

    if min_age is None and max_age is None and universal_age is None:
        return False

    if age is None:
        missing.append("Age")
        missing_te.append("వయసు")
        missing_hi.append("आयु")
        return False

    if universal_age is not None and age >= universal_age:
        matched.append(f"Senior citizen universal age criterion met ({age} ≥ {universal_age} years)")
        matched_te.append(f"సీనియర్ సిటిజన్ సార్వత్రిక వయసు అర్హత సరిపోయింది ({age} ≥ {universal_age} ఏళ్లు)")
        matched_hi.append(f"वरिष्ठ नागरिक सार्वभौमिक आयु मानदंड पूरा ({age} ≥ {universal_age} वर्ष)")
        return True

    if min_age is not None:
        if age >= min_age:
            matched.append(f"Age requirement satisfied ({age} ≥ {min_age} years)")
            matched_te.append(f"వయసు అర్హత సరిపోయింది ({age} ≥ {min_age} ఏళ్లు)")
            matched_hi.append(f"न्यूनतम आयु पात्रता पूर्ण ({age} ≥ {min_age} वर्ष)")
        else:
            failed.append(f"Minimum age is {min_age} years (entered: {age})")
            failed_te.append(f"కనీస వయసు {min_age} సంవత్సరాలు ఉండాలి (నమోదు చేసినది: {age})")
            failed_hi.append(f"न्यूनतम आयु {min_age} वर्ष होनी चाहिए (दर्ज: {age})")

    if max_age is not None:
        if age <= max_age:
            matched.append(f"Maximum age limit satisfied ({age} ≤ {max_age} years)")
            matched_te.append(f"గరిష్ట వయసు పరిమితి లోపు ఉంది ({age} ≤ {max_age} ఏళ్లు)")
            matched_hi.append(f"अधिकतम आयु सीमा के भीतर ({age} ≤ {max_age} वर्ष)")
        else:
            failed.append(f"Age exceeds maximum limit of {max_age} years (entered: {age})")
            failed_te.append(f"గరిష్ట వయసు పరిమితి {max_age} ఏళ్లను మించింది (నమోదు చేసినది: {age})")
            failed_hi.append(f"आयु अधिकतम सीमा {max_age} वर्ष से अधिक है (दर्ज: {age})")

    return False


def _evaluate_income(
    citizen: Dict[str, Any],
    rules: Dict[str, Any],
    matched: List[str],
    matched_te: List[str],
    matched_hi: List[str],
    failed: List[str],
    failed_te: List[str],
    failed_hi: List[str],
    missing: List[str],
    missing_te: List[str],
    missing_hi: List[str],
) -> None:
    """Evaluate general or residence-dependent annual income limits."""
    max_income = rules.get("max_income")
    max_rural = rules.get("max_income_rural")
    max_urban = rules.get("max_income_urban")

    if max_income is None and max_rural is None and max_urban is None:
        return

    income = citizen.get("annual_income")
    residence = (citizen.get("residence") or "").strip().lower()

    if max_rural is not None or max_urban is not None:
        if not residence:
            missing.append("Rural / Urban residence (needed to check area income limit)")
            missing_te.append("గ్రామీణ / పట్టణ నివాసం (ప్రాంతీయ ఆదాయ పరిమితి కోసం అవసరం)")
            missing_hi.append("ग्रामीण / शहरी निवास (क्षेत्रीय आय सीमा जांचने के लिए आवश्यक)")
            return
        applicable_limit = max_rural if residence == "rural" else max_urban
        area_label = "Rural" if residence == "rural" else "Urban"
        area_label_te = "గ్రామీణ" if residence == "rural" else "పట్టణ"
        area_label_hi = "ग्रामीण" if residence == "rural" else "शहरी"
    else:
        applicable_limit = max_income
        area_label = ""
        area_label_te = ""
        area_label_hi = ""

    if applicable_limit is None:
        return

    if income is None:
        missing.append("Annual family income")
        missing_te.append("కుటుంబ వార్షిక ఆదాయం")
        missing_hi.append("वार्षिक पारिवारिक आय")
        return

    prefix = f"{area_label} " if area_label else ""
    prefix_te = f"{area_label_te} " if area_label_te else ""
    prefix_hi = f"{area_label_hi} " if area_label_hi else ""

    if income <= applicable_limit:
        matched.append(
            f"{prefix}Income within scheme limit ({_format_inr(income)} ≤ {_format_inr(applicable_limit)})"
        )
        matched_te.append(
            f"{prefix_te}వార్షిక ఆదాయం పథక పరిమితి లోపు ఉంది ({_format_inr(income)} ≤ {_format_inr(applicable_limit)})"
        )
        matched_hi.append(
            f"{prefix_hi}वार्षिक आय योजना की सीमा के भीतर है ({_format_inr(income)} ≤ {_format_inr(applicable_limit)})"
        )
    else:
        failed.append(
            f"{prefix}Annual income exceeds limit of {_format_inr(applicable_limit)} (entered: {_format_inr(income)})"
        )
        failed_te.append(
            f"{prefix_te}వార్షిక ఆదాయం {_format_inr(applicable_limit)} పరిమితిని మించింది (నమోదు చేసినది: {_format_inr(income)})"
        )
        failed_hi.append(
            f"{prefix_hi}वार्षिक आय {_format_inr(applicable_limit)} की सीमा से अधिक है (दर्ज: {_format_inr(income)})"
        )


def _evaluate_list_rule(
    field_value: Any,
    allowed_values: Any,
    label: str,
    label_te: str,
    label_hi: str,
    matched: List[str],
    matched_te: List[str],
    matched_hi: List[str],
    failed: List[str],
    failed_te: List[str],
    failed_hi: List[str],
    missing: List[str],
    missing_te: List[str],
    missing_hi: List[str],
) -> None:
    """Evaluate a discrete single-or-list membership condition."""
    if not allowed_values:
        return

    allowed_list = [allowed_values] if isinstance(allowed_values, str) else list(allowed_values)
    normalized_allowed = [item.strip().lower() for item in allowed_list]

    if not field_value:
        missing.append(label)
        missing_te.append(label_te)
        missing_hi.append(label_hi)
        return

    if str(field_value).strip().lower() in normalized_allowed:
        matched.append(f"{label} requirement satisfied ({field_value})")
        matched_te.append(f"{label_te} అర్హత సరిపోయింది ({field_value})")
        matched_hi.append(f"{label_hi} पात्रता पूर्ण ({field_value})")
    else:
        expected_str = " / ".join(allowed_list)
        failed.append(f"{label} must be {expected_str} (entered: {field_value})")
        failed_te.append(f"{label_te} '{expected_str}' అయి ఉండాలి (నమోదు చేసినది: {field_value})")
        failed_hi.append(f"{label_hi} '{expected_str}' होना चाहिए (दर्ज: {field_value})")


def check_eligibility(citizen: Dict[str, Any], scheme: Dict[str, Any]) -> Dict[str, Any]:
    """Compare a citizen profile against a scheme's rules and explain every condition."""
    matched: List[str] = []
    matched_te: List[str] = []
    matched_hi: List[str] = []
    failed: List[str] = []
    failed_te: List[str] = []
    failed_hi: List[str] = []
    missing: List[str] = []
    missing_te: List[str] = []
    missing_hi: List[str] = []

    rules = scheme.get("eligibility_rules", {})

    # 1. Age & optional universal senior override
    universal_override = _evaluate_age(
        citizen,
        rules,
        matched,
        matched_te,
        matched_hi,
        failed,
        failed_te,
        failed_hi,
        missing,
        missing_te,
        missing_hi,
    )

    # 2. Income (bypassed only if universal senior age override applies, e.g. PM-JAY 70+)
    if not universal_override:
        _evaluate_income(
            citizen,
            rules,
            matched,
            matched_te,
            matched_hi,
            failed,
            failed_te,
            failed_hi,
            missing,
            missing_te,
            missing_hi,
        )

    # 3. State
    _evaluate_list_rule(
        citizen.get("state"),
        rules.get("state"),
        "State",
        "రాష్ట్రం",
        "राज्य",
        matched,
        matched_te,
        matched_hi,
        failed,
        failed_te,
        failed_hi,
        missing,
        missing_te,
        missing_hi,
    )

    # 4. Gender
    _evaluate_list_rule(
        citizen.get("gender"),
        rules.get("gender"),
        "Gender",
        "లింగం",
        "लिंग",
        matched,
        matched_te,
        matched_hi,
        failed,
        failed_te,
        failed_hi,
        missing,
        missing_te,
        missing_hi,
    )

    # 5. Residence (Rural / Urban)
    _evaluate_list_rule(
        citizen.get("residence"),
        rules.get("residence"),
        "Residence type",
        "నివాస ప్రాంతం",
        "निवास क्षेत्र",
        matched,
        matched_te,
        matched_hi,
        failed,
        failed_te,
        failed_hi,
        missing,
        missing_te,
        missing_hi,
    )

    # 6. Required Occupation
    _evaluate_list_rule(
        citizen.get("occupation"),
        rules.get("occupation"),
        "Occupation",
        "వృత్తి",
        "व्यवसाय",
        matched,
        matched_te,
        matched_hi,
        failed,
        failed_te,
        failed_hi,
        missing,
        missing_te,
        missing_hi,
    )

    # 7. Excluded Occupations (e.g. Government Employee)
    excluded_occ = rules.get("excluded_occupations") or []
    if excluded_occ and not universal_override:
        occ = citizen.get("occupation")
        if not occ:
            missing.append("Occupation (to verify exclusion criteria)")
            missing_te.append("వృత్తి (మినహాయింపు నిబంధనల పరిశీలన కోసం)")
            missing_hi.append("व्यवसाय (अपवर्जन मानदंड जांचने के लिए)")
        elif occ.strip().lower() in [item.strip().lower() for item in excluded_occ]:
            failed.append(f"Occupation '{occ}' is excluded under scheme guidelines")
            failed_te.append(f"'{occ}' వృత్తి వారికి ఈ పథకం నిబంధనల ప్రకారం మినహాయింపు లేదు")
            failed_hi.append(f"योजना दिशानिर्देशों के तहत '{occ}' व्यवसाय अपवर्जित है")
        else:
            matched.append(f"Not in excluded occupation group ({occ})")
            matched_te.append(f"మినహాయించిన వృత్తి వర్గంలో లేరు ({occ})")
            matched_hi.append(f"अपवर्जित व्यवसाय वर्ग में नहीं ({occ})")

    # 8. Social Category (if scheme restricts to specific categories)
    _evaluate_list_rule(
        citizen.get("category"),
        rules.get("category"),
        "Category",
        "వర్గం",
        "सामाजिक वर्ग",
        matched,
        matched_te,
        matched_hi,
        failed,
        failed_te,
        failed_hi,
        missing,
        missing_te,
        missing_hi,
    )

    if failed:
        status = "not_matching"
    elif missing:
        status = "needs_information"
    else:
        status = "potential_match"

    return {
        "scheme_id": scheme["id"],
        "scheme": scheme["name"],
        "scheme_te": scheme.get("name_te", scheme["name"]),
        "scheme_hi": scheme.get("name_hi", scheme["name"]),
        "category_tag": scheme.get("category_tag", ""),
        "category_tag_te": scheme.get("category_tag_te", scheme.get("category_tag", "")),
        "category_tag_hi": scheme.get("category_tag_hi", scheme.get("category_tag", "")),
        "region": scheme.get("region", "All India"),
        "description": scheme.get("description", ""),
        "description_te": scheme.get("description_te", scheme.get("description", "")),
        "description_hi": scheme.get("description_hi", scheme.get("description", "")),
        "status": status,
        "matched_conditions": matched,
        "matched_conditions_te": matched_te,
        "matched_conditions_hi": matched_hi,
        "failed_conditions": failed,
        "failed_conditions_te": failed_te,
        "failed_conditions_hi": failed_hi,
        "missing_information": missing,
        "missing_information_te": missing_te,
        "missing_information_hi": missing_hi,
        "manual_verification_notes": rules.get("manual_verification_notes", []),
        "manual_verification_notes_te": rules.get("manual_verification_notes_te", []),
        "manual_verification_notes_hi": rules.get("manual_verification_notes_hi", []),
        "benefits": scheme.get("benefits", []),
        "benefits_te": scheme.get("benefits_te", scheme.get("benefits", [])),
        "benefits_hi": scheme.get("benefits_hi", scheme.get("benefits", [])),
        "documents": scheme.get("documents", []),
        "documents_te": scheme.get("documents_te", scheme.get("documents", [])),
        "documents_hi": scheme.get("documents_hi", scheme.get("documents", [])),
        "official_url": scheme["official_url"],
        "source_url": scheme["source_url"],
        "last_verified": scheme.get("last_verified"),
    }


def evaluate_all_schemes(
    citizen: Dict[str, Any], schemes: List[Dict[str, Any]]
) -> Tuple[List[Dict[str, Any]], Dict[str, int]]:
    """Evaluate all schemes and return sorted evaluations plus status counts."""
    evaluations = [check_eligibility(citizen, scheme) for scheme in schemes]
    evaluations.sort(key=lambda item: (STATUS_PRIORITY[item["status"]], item["scheme_id"]))

    summary = {
        "total": len(evaluations),
        "potential_match": sum(1 for item in evaluations if item["status"] == "potential_match"),
        "needs_information": sum(1 for item in evaluations if item["status"] == "needs_information"),
        "not_matching": sum(1 for item in evaluations if item["status"] == "not_matching"),
    }
    return evaluations, summary
