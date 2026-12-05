"""Outbound notification formatting and delivery for CivicConnect (Email, WhatsApp, SMS)."""

import base64
from email.message import EmailMessage
import json
import os
import re
import smtplib
from typing import Any, Dict, List, Optional, Tuple
from urllib import error, parse, request

EMAIL_REGEX = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")


def normalize_phone(raw_phone: str) -> str:
    """Normalize a mobile number to E.164-like format (defaulting 10-digit numbers to +91)."""
    cleaned = re.sub(r"[^\d+]", "", raw_phone.strip())
    if not cleaned:
        return ""
    if cleaned.startswith("+"):
        digits = cleaned[1:]
        return f"+{digits}" if digits.isdigit() and 10 <= len(digits) <= 15 else ""
    if len(cleaned) == 10:
        return f"+91{cleaned}"
    if 11 <= len(cleaned) <= 15:
        return f"+{cleaned}"
    return ""


def _pick_field(item: Dict[str, Any], field: str, lang: str) -> Any:
    if lang == "te" and item.get(f"{field}_te"):
        return item[f"{field}_te"]
    if lang == "hi" and item.get(f"{field}_hi"):
        return item[f"{field}_hi"]
    return item.get(field)


def _pick_list(item: Dict[str, Any], field: str, lang: str) -> List[str]:
    if lang == "te" and item.get(f"{field}_te"):
        return item[f"{field}_te"]
    if lang == "hi" and item.get(f"{field}_hi"):
        return item[f"{field}_hi"]
    return item.get(field) or []


def format_eligibility_message(
    profile: Dict[str, Any],
    evaluations: List[Dict[str, Any]],
    lang: str = "en",
    compact: bool = False,
) -> Tuple[str, str]:
    """Build a localized subject and body summarizing matched schemes and required documents."""
    matches = [e for e in evaluations if e.get("status") == "potential_match"]
    needs_info = [e for e in evaluations if e.get("status") == "needs_information"]

    headings = {
        "en": {
            "subject": f"CivicConnect: {len(matches)} Eligible Welfare Schemes & Required Documents",
            "title": "CivicConnect Welfare Eligibility Summary",
            "matched_header": f"Potentially Eligible Schemes ({len(matches)}):",
            "docs_label": "Required Documents",
            "portal_label": "Official Portal",
            "missing_header": f"Schemes Needing More Information ({len(needs_info)}):",
            "none_matched": "No schemes matched all criteria yet. Please complete missing profile details on CivicConnect.",
            "disclaimer": "Disclaimer: Indicative screening only. Please verify final eligibility on the official government portal.",
        },
        "te": {
            "subject": f"CivicConnect: {len(matches)} అర్హత గల సంక్షేమ పథకాలు & అవసరమైన పత్రాలు",
            "title": "CivicConnect సంక్షేమ పథకాల అర్హత సారాంశం",
            "matched_header": f"సంభావ్య అర్హత గల పథకాలు ({len(matches)}):",
            "docs_label": "అవసరమైన పత్రాలు",
            "portal_label": "అధికారిక పోర్టల్",
            "missing_header": f"అదనపు సమాచారం అవసరమైన పథకాలు ({len(needs_info)}):",
            "none_matched": "ప్రస్తుతం అన్ని నిబంధనలకు సరిపోయిన పథకాలు లేవు. దయచేసి వివరాలు పూర్తి చేయండి.",
            "disclaimer": "గమనిక: ఇది ప్రాథమిక మార్గదర్శక సమాచారం మాత్రమే. తుది అర్హతను అధికారిక పోర్టల్‌లో నిర్ధారించుకోండి.",
        },
        "hi": {
            "subject": f"CivicConnect: {len(matches)} पात्र कल्याण योजनाएं और आवश्यक दस्तावेज़",
            "title": "CivicConnect कल्याण योजना पात्रता सारांश",
            "matched_header": f"संभावित पात्र योजनाएं ({len(matches)}):",
            "docs_label": "आवश्यक दस्तावेज़",
            "portal_label": "आधिकारिक पोर्टल",
            "missing_header": f"अधिक जानकारी वाली योजनाएं ({len(needs_info)}):",
            "none_matched": "अभी सभी मानदंडों से मेल खाने वाली कोई योजना नहीं मिली। कृपया छूटा हुआ विवरण भरें।",
            "disclaimer": "अस्वीकरण: यह केवल सांकेतिक जांच है। कृपया अंतिम पात्रता की पुष्टि आधिकारिक पोर्टल पर करें।",
        },
    }[lang if lang in ("en", "te", "hi") else "en"]

    profile_parts = []
    if profile.get("age") is not None:
        profile_parts.append(f"Age: {profile['age']}")
    if profile.get("gender"):
        profile_parts.append(f"Gender: {profile['gender']}")
    if profile.get("state"):
        profile_parts.append(f"State: {profile['state']}")
    if profile.get("annual_income") is not None:
        profile_parts.append(f"Income: ₹{int(profile['annual_income']):,}")
    if profile.get("occupation"):
        profile_parts.append(f"Occupation: {profile['occupation']}")

    lines: List[str] = [headings["title"]]
    if profile_parts:
        lines.append(" | ".join(profile_parts))
    lines.append("")

    if matches:
        lines.append(headings["matched_header"])
        shown_matches = matches[:8] if compact else matches
        for idx, item in enumerate(shown_matches, start=1):
            name = _pick_field(item, "scheme", lang)
            docs = _pick_list(item, "documents", lang)
            portal = item.get("official_url", "")
            lines.append(f"{idx}. {name}")
            if docs:
                doc_text = "; ".join(docs[:4] if compact else docs)
                lines.append(f"   - {headings['docs_label']}: {doc_text}")
            if portal:
                lines.append(f"   - {headings['portal_label']}: {portal}")
        if compact and len(matches) > len(shown_matches):
            lines.append(f"... +{len(matches) - len(shown_matches)} more schemes")
    else:
        lines.append(headings["none_matched"])
        if needs_info:
            lines.append("")
            lines.append(headings["missing_header"])
            for idx, item in enumerate(needs_info[:5], start=1):
                lines.append(f"{idx}. {_pick_field(item, 'scheme', lang)}")

    lines.append("")
    lines.append(headings["disclaimer"])
    return headings["subject"], "\n".join(lines)


def _send_via_smtp(recipient_email: str, subject: str, body: str) -> Tuple[bool, str]:
    """Send an email via SMTP if environment configuration is present."""
    smtp_host = os.getenv("SMTP_HOST", "").strip()
    smtp_user = os.getenv("SMTP_USER", "").strip()
    smtp_password = os.getenv("SMTP_PASSWORD", "").strip()
    smtp_from = os.getenv("SMTP_FROM", smtp_user).strip()
    smtp_port = int(os.getenv("SMTP_PORT", "587"))

    if not (smtp_host and smtp_user and smtp_password):
        return (
            False,
            "SMTP server is not configured locally; use the pre-filled email action or configure SMTP_HOST/SMTP_USER/SMTP_PASSWORD.",
        )

    msg = EmailMessage()
    msg["Subject"] = subject
    msg["From"] = smtp_from
    msg["To"] = recipient_email
    msg.set_content(body)

    if smtp_port == 465:
        with smtplib.SMTP_SSL(smtp_host, smtp_port, timeout=12) as server:
            server.login(smtp_user, smtp_password)
            server.send_message(msg)
    else:
        with smtplib.SMTP(smtp_host, smtp_port, timeout=12) as server:
            server.starttls()
            server.login(smtp_user, smtp_password)
            server.send_message(msg)

    return True, f"Email delivered to {recipient_email} via SMTP."


def _send_via_twilio(channel: str, recipient_phone: str, body: str) -> Tuple[bool, str]:
    """Send a WhatsApp or SMS message via Twilio REST API when credentials are configured."""
    account_sid = os.getenv("TWILIO_ACCOUNT_SID", "").strip()
    auth_token = os.getenv("TWILIO_AUTH_TOKEN", "").strip()
    from_number = (
        os.getenv("TWILIO_WHATSAPP_FROM", "").strip()
        if channel == "whatsapp"
        else os.getenv("TWILIO_SMS_FROM", "").strip()
    )

    if not (account_sid and auth_token and from_number):
        return (
            False,
            f"{channel.upper()} gateway is not configured locally; open the pre-filled {channel.upper()} link or set TWILIO_* env vars.",
        )

    to_value = f"whatsapp:{recipient_phone}" if channel == "whatsapp" else recipient_phone
    from_value = (
        from_number
        if (channel != "whatsapp" or from_number.startswith("whatsapp:"))
        else f"whatsapp:{from_number}"
    )

    url = f"https://api.twilio.com/2010-04-01/Accounts/{account_sid}/Messages.json"
    message_fields = {"To": to_value, "Body": body[:1500]}
    if channel == "sms" and from_number.startswith("MG"):
        # Twilio Messaging Service SIDs use MessagingServiceSid instead of From.
        message_fields["MessagingServiceSid"] = from_number
    else:
        message_fields["From"] = from_value
    form_data = parse.urlencode(message_fields).encode("utf-8")
    creds = base64.b64encode(f"{account_sid}:{auth_token}".encode("utf-8")).decode("ascii")

    req = request.Request(
        url,
        data=form_data,
        headers={
            "Authorization": f"Basic {creds}",
            "Content-Type": "application/x-www-form-urlencoded",
        },
        method="POST",
    )
    try:
        with request.urlopen(req, timeout=12) as resp:
            resp_body = json.loads(resp.read().decode("utf-8"))
            sid = resp_body.get("sid", "queued")
            return True, f"{channel.upper()} message sent to {recipient_phone} (SID: {sid})."
    except error.HTTPError as exc:
        try:
            provider_error = json.loads(exc.read().decode("utf-8"))
            message = provider_error.get("message", str(exc))
            code = provider_error.get("code")
            if code:
                message = f"Twilio error {code}: {message}"
        except (ValueError, UnicodeDecodeError):
            message = str(exc)
        raise RuntimeError(message) from exc


def dispatch_notification(
    channel: str,
    recipient: str,
    profile: Dict[str, Any],
    evaluations: List[Dict[str, Any]],
    lang: str = "en",
) -> Dict[str, Any]:
    """Validate recipient, build localized message, attempt delivery, and provide fallback URI."""
    compact = channel in ("whatsapp", "sms")
    subject, body = format_eligibility_message(profile, evaluations, lang=lang, compact=compact)

    if channel == "email":
        cleaned_email = recipient.strip()
        if not EMAIL_REGEX.match(cleaned_email):
            raise ValueError("Please provide a valid email address.")
        fallback_url = (
            f"mailto:{parse.quote(cleaned_email)}?"
            f"subject={parse.quote(subject)}&body={parse.quote(body)}"
        )
        try:
            delivered, detail = _send_via_smtp(cleaned_email, subject, body)
        except Exception as exc:
            delivered, detail = False, f"SMTP delivery failed ({exc}); use the Mail app button below."
        return {
            "channel": "email",
            "recipient": cleaned_email,
            "delivered": delivered,
            "status": "sent" if delivered else "ready_via_app",
            "detail": detail,
            "subject": subject,
            "message_preview": body,
            "fallback_url": fallback_url,
        }

    normalized_phone = normalize_phone(recipient)
    if not normalized_phone:
        raise ValueError("Please provide a valid 10-digit or E.164 mobile number.")

    digits_only = normalized_phone.lstrip("+")
    if channel == "whatsapp":
        fallback_url = f"https://wa.me/{digits_only}?text={parse.quote(body)}"
    else:
        fallback_url = f"sms:{normalized_phone}?body={parse.quote(body)}"

    try:
        delivered, detail = _send_via_twilio(channel, normalized_phone, body)
    except Exception as exc:
        delivered, detail = False, f"{channel.upper()} delivery failed ({exc}); use the direct app link below."

    return {
        "channel": channel,
        "recipient": normalized_phone,
        "delivered": delivered,
        "status": "sent" if delivered else "ready_via_app",
        "detail": detail,
        "subject": None,
        "message_preview": body,
        "fallback_url": fallback_url,
    }
