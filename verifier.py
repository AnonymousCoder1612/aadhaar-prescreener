import asyncio
import json
import os
import re
from typing import Any

from google import genai
from google.genai import types

MODEL_NAME = os.getenv("GEMINI_MODEL", "gemini-3.5-flash-lite")

OFFICIAL_MYAADHAAR_URL = "https://myaadhaar.uidai.gov.in/"

NINE_POINT_RULES = [
    "Exact name match (spaces & word order)",
    "All details filled in BLOCK letters",
    "Zero scribbles, folds, burns, or watermarks",
    "Applicant (1x) & Certifier (2x) centered signs",
    "Cross-sign starts center below neck -> paper",
    "Double stamp (below sign + certifier box)",
    "Top checklist & certifier cadre boxes ticked",
    "Issued within last 3 months (90 days)",
    "Passport photo has a light background",
]


def _get_client() -> genai.Client:
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        raise RuntimeError("GEMINI_API_KEY is not configured in the environment.")
    return genai.Client(api_key=api_key)


def _strip_json_fences(raw: str) -> str:
    cleaned = raw.strip()
    cleaned = re.sub(r"^```(?:json)?\s*", "", cleaned, flags=re.IGNORECASE)
    cleaned = re.sub(r"\s*```$", "", cleaned)
    return cleaned.strip()


def _normalize_name(name: str) -> str:
    return re.sub(r"\s+", " ", (name or "").strip()).upper()


def _extract_tenth_name_sync(image_bytes: bytes, mime_type: str) -> str:
    client = _get_client()
    prompt = (
        "Extract ONLY the student's full printed name from this 10th class certificate. "
        "Preserve exact spelling, spaces, and word order. Do not include labels, IDs, or extra text. "
        'Return strict JSON: {"student_full_name": "..."}'
    )
    response = client.models.generate_content(
        model=MODEL_NAME,
        contents=[
            types.Part.from_bytes(data=image_bytes, mime_type=mime_type),
            prompt,
        ],
        config=types.GenerateContentConfig(
            temperature=0.0,
            response_mime_type="application/json",
        ),
    )
    payload = json.loads(_strip_json_fences(response.text or "{}"))
    name = _normalize_name(str(payload.get("student_full_name", "")))
    if not name:
        raise ValueError("Could not extract student full name from the 10th certificate.")
    return name


def _audit_application_form_sync(
    image_bytes: bytes,
    mime_type: str,
    tenth_name: str,
    poa_document: str = "",
) -> dict[str, Any]:
    client = _get_client()
    master_name = _normalize_name(tenth_name)

    prompt = f"""
You are a strict document compliance auditor for an Aadhaar address-update certificate pre-screener.
Master 10th-certificate name: "{master_name}"
Selected Proof of Address context: "{poa_document or "Not specified"}"

Audit the uploaded form against these 9 rules:
1. Exact name match (spaces & word order) against "{master_name}"
2. All details filled in BLOCK letters
3. Zero scribbles, folds, burns, or watermarks
4. Applicant (1x) & Certifier (2x) centered signs
5. Cross-sign starts center below neck -> paper
6. Double stamp (below sign + certifier box)
7. Top checklist & certifier cadre boxes ticked
8. Issued within last 3 months (90 days)
9. Passport photo has a light background

Do NOT extract, repeat, or store any government ID numbers.
Return strict JSON only:
{{
  "extracted_name": "...",
  "checks": [
    {{"rule": "...", "passed": true/false, "remark": "..."}}
  ]
}}
""".strip()

    response = client.models.generate_content(
        model=MODEL_NAME,
        contents=[
            types.Part.from_bytes(data=image_bytes, mime_type=mime_type),
            prompt,
        ],
        config=types.GenerateContentConfig(
            temperature=0.0,
            response_mime_type="application/json",
        ),
    )

    payload = json.loads(_strip_json_fences(response.text or "{}"))
    raw_checks = payload.get("checks") if isinstance(payload.get("checks"), list) else []

    extracted_name = _normalize_name(str(payload.get("extracted_name", "")))
    exact_name_ok = bool(extracted_name) and extracted_name == master_name

    normalized_checks: list[dict[str, Any]] = []
    issues: list[str] = []

    for idx, rule_label in enumerate(NINE_POINT_RULES):
        item = raw_checks[idx] if idx < len(raw_checks) and isinstance(raw_checks[idx], dict) else {}
        passed = bool(item.get("passed", False))
        remark = str(item.get("remark") or "Needs clearer document visibility.").strip()

        if idx == 0:
            passed = passed and exact_name_ok
            if not passed:
                remark = (
                    f'Expected exact match "{master_name}", got "{extracted_name or "unreadable"}".'
                )

        normalized_checks.append({
            "rule": rule_label,
            "passed": passed,
            "remark": remark,
        })
        if not passed:
            issues.append(f"{rule_label}: {remark}")

    passed_count = sum(1 for c in normalized_checks if c["passed"])
    score = round((passed_count / len(NINE_POINT_RULES)) * 100)
    status = "PASS" if len(issues) == 0 else "FAIL"

    return {
        "status": status,
        "score": score,
        "checks": normalized_checks,
        "issues": issues,
        "official_url": OFFICIAL_MYAADHAAR_URL if status == "PASS" else None,
    }


async def extract_tenth_name(image_bytes: bytes, mime_type: str) -> str:
    return await asyncio.to_thread(_extract_tenth_name_sync, image_bytes, mime_type)


async def audit_application_form(
    image_bytes: bytes,
    mime_type: str,
    tenth_name: str,
    poa_document: str = "",
) -> dict[str, Any]:
    return await asyncio.to_thread(
        _audit_application_form_sync,
        image_bytes,
        mime_type,
        tenth_name,
        poa_document,
    )
