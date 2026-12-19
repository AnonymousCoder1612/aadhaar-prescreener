import os
from datetime import datetime, date
from typing import Optional
from pydantic import BaseModel, Field
from google import genai
from google.genai import types
from dotenv import load_dotenv

load_dotenv()
client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

MODEL_NAME = "gemini-3.5-flash-lite"


class TenthCertExtraction(BaseModel):
    is_tenth_certificate: bool = Field(
        description="True if image is a 10th class / SSC / SSLC / Matriculation certificate or marksheet."
    )
    student_full_name: Optional[str] = Field(
        None,
        description="Exact full name of the student as printed on the 10th certificate, preserving exact spaces and word order."
    )


class ApplicationFormExtraction(BaseModel):
    is_aadhaar_certificate: bool = Field(
        description="True if image is a UIDAI Certificate for Aadhaar Enrolment/Update."
    )
    applicant_name_exact: Optional[str] = Field(
        None,
        description="Exact applicant full name written on the form, preserving exact spaces and word order."
    )
    all_details_in_block_letters: bool = Field(
        description="True ONLY if all handwritten resident & address details are filled cleanly in CAPITAL/BLOCK letters."
    )
    has_physical_damage_or_watermark: bool = Field(
        description="True if there are ANY scribbles, folding creases, burns, watermarks, overwriting, whitener, or physical damages."
    )
    applicant_signature_present_and_centered: bool = Field(
        description="True if applicant has signed once and the signature is properly centered inside its box."
    )
    certifier_signature_count: int = Field(
        description="Total count of certifier signatures visible on the form (expected: 2)."
    )
    certifier_signatures_centered: bool = Field(
        description="True if certifier's signatures are properly centered in their designated areas."
    )
    photo_present: bool = Field(
        description="True if a passport-size photo of the resident is attached."
    )
    photo_has_dark_background: bool = Field(
        description="True if the passport photo has a dark, shadowed, or non-light background."
    )
    photo_cross_sign_valid_from_below_neck: bool = Field(
        description=(
            "True ONLY if the certifier's signature on the passport photo starts precisely at the "
            "center just below the neck and continues horizontally onto the white form paper. "
            "False if it starts before, after, too high, too low, or is slanted."
        )
    )
    photo_stamp_present_below_sign: bool = Field(
        description="True if the certifier's official stamp is placed on the passport photo BELOW the signature."
    )
    certifier_box_stamp_and_sign_present: bool = Field(
        description="True if both the certifier's official stamp AND signature are present in the bottom-right certifier sign box."
    )
    certifier_top_checkboxes_all_ticked: bool = Field(
        description="True if ALL checkboxes in the checklist on top of the certifier sign box are ticked."
    )
    certifier_cadre_checkbox_ticked: bool = Field(
        description="True if the certifier has ticked the checkbox for the cadre/category they belong to."
    )
    issue_date_str: Optional[str] = Field(
        None, description="Issue date in DD-MM-YYYY format if legible, else null."
    )
    aadhaar_number_filled_12_digits: bool = Field(
        description="True if the 12-digit Aadhaar box appears filled. DO NOT output the digits."
    )


def extract_tenth_certificate(image_bytes: bytes, mime_type: str = "image/jpeg") -> TenthCertExtraction:
    prompt = (
        "Inspect this 10th class / SSC / SSLC / Matriculation certificate or marksheet. "
        "Extract the student's FULL NAME with EXACT spaces and word order as printed."
    )
    response = client.models.generate_content(
        model=MODEL_NAME,
        contents=[types.Part.from_bytes(data=image_bytes, mime_type=mime_type), prompt],
        config=types.GenerateContentConfig(
            response_mime_type="application/json",
            response_schema=TenthCertExtraction,
            temperature=0.0,
        ),
    )
    return TenthCertExtraction.model_validate_json(response.text)


def extract_application_form(image_bytes: bytes, mime_type: str = "image/jpeg") -> ApplicationFormExtraction:
    prompt = """
You are a strict UIDAI document verification auditor inspecting a 'Certificate for Aadhaar Enrolment/Update' application form.
Evaluate every field strictly against these rejection rules:
1. All details must be filled in BLOCK (CAPITAL) letters.
2. Zero tolerance for scribbles, folding creases, burns, watermarks, overwriting, whitener, or physical damages.
3. Exact applicant name: preserve exact spaces between characters/words and exact word order.
4. Signatures: Applicant must sign once (centered). Certifier must sign TWICE (centered).
5. Photo cross-sign: Certifier's signature on the passport photo must start from the CENTER BELOW THE NECK and continue straight onto the paper. Reject if shifted before, after, top, bottom, or slanted.
6. Stamps: Certifier must stamp TWICE — once on the passport photo BELOW the signature, and once inside the certifier sign box along with the signature.
7. Checkboxes: ALL checkboxes on top of the certifier sign box must be ticked, AND the certifier's cadre/category checkbox must be ticked.
8. Passport photo background: flag `photo_has_dark_background=True` if the background is dark/dim/non-plain.
9. NEVER output Aadhaar digits.
"""
    response = client.models.generate_content(
        model=MODEL_NAME,
        contents=[types.Part.from_bytes(data=image_bytes, mime_type=mime_type), prompt],
        config=types.GenerateContentConfig(
            response_mime_type="application/json",
            response_schema=ApplicationFormExtraction,
            temperature=0.0,
        ),
    )
    return ApplicationFormExtraction.model_validate_json(response.text)


def exact_name_matches(tenth_name: str, form_name: str) -> bool:
    """Case-insensitive, STRICT space- and word-order-sensitive match."""
    return tenth_name.strip().lower() == form_name.strip().lower()


def evaluate_full_submission(
    tenth_name: str,
    form: ApplicationFormExtraction,
    reference_date: date = date.today(),
) -> dict:
    checks = []
    issues = []

    def record(label: str, passed: bool, remark: str):
        checks.append({"rule": label, "passed": passed, "remark": remark})
        if not passed:
            issues.append(f"{label}: {remark}")

    if not form.is_aadhaar_certificate:
        return {
            "status": "REJECT",
            "score": 0,
            "official_url": None,
            "issues": ["Uploaded application form is not a recognized UIDAI Certificate for Aadhaar Enrolment/Update."],
            "checks": [],
            "extracted_form_name": None,
        }

    # 0. Exact Name Match (even with spaces & word order)
    form_name = form.applicant_name_exact or ""
    name_ok = bool(tenth_name.strip() and form_name.strip() and exact_name_matches(tenth_name, form_name))
    record(
        "Exact Name Match (10th Certificate vs Form)",
        name_ok,
        f"Matched exactly ('{form_name}')."
        if name_ok
        else f"Mismatch! 10th Certificate: '{tenth_name}' vs Application Form: '{form_name}' (exact spaces and word order required).",
    )

    # 1. Block Letters
    record(
        "Block Letters Only",
        form.all_details_in_block_letters,
        "All details are filled in block letters."
        if form.all_details_in_block_letters
        else "All details must be filled strictly in BLOCK (CAPITAL) letters.",
    )

    # 2. No Physical Damage / Watermarks / Overwriting
    record(
        "No Scribbles, Damage or Watermarks",
        not form.has_physical_damage_or_watermark,
        "Document is clean with no damage or watermarks."
        if not form.has_physical_damage_or_watermark
        else "Detected scribbles, folding, burns, watermark, overwriting, or physical damage.",
    )

    # 3. Signatures (Applicant 1x centered, Certifier 2x centered)
    sigs_ok = (
        form.applicant_signature_present_and_centered
        and form.certifier_signature_count == 2
        and form.certifier_signatures_centered
    )
    record(
        "Signatures (Applicant 1×, Certifier 2× Centered)",
        sigs_ok,
        "All required signatures are present and centered."
        if sigs_ok
        else f"Invalid signatures (applicant centered: {form.applicant_signature_present_and_centered}, certifier count: {form.certifier_signature_count}/2, centered: {form.certifier_signatures_centered}).",
    )

    # 4. Photo Cross-Sign (Center below neck onto paper)
    record(
        "Photo Cross-Sign (Center Below Neck → Paper)",
        form.photo_present and form.photo_cross_sign_valid_from_below_neck,
        "Cross-signature starts at center below neck and continues cleanly onto the paper."
        if (form.photo_present and form.photo_cross_sign_valid_from_below_neck)
        else "Rejected: photo cross-sign must start from center below neck and continue straight onto the paper (no shift top/bottom/before/after/slant).",
    )

    # 5. Double Stamp (Below photo sign + Certifier box)
    stamps_ok = form.photo_stamp_present_below_sign and form.certifier_box_stamp_and_sign_present
    record(
        "Certifier Double Stamp & Box Signature",
        stamps_ok,
        "Both stamps (below photo signature and inside certifier box) are present."
        if stamps_ok
        else "Certifier must stamp twice: once on the passport photo below the signature, and once inside the certifier sign box with signature.",
    )

    # 6. Checkboxes (Top checklist + Cadre)
    boxes_ok = form.certifier_top_checkboxes_all_ticked and form.certifier_cadre_checkbox_ticked
    record(
        "Certifier Checkboxes & Cadre Selection",
        boxes_ok,
        "All checklist boxes and certifier cadre box are ticked."
        if boxes_ok
        else "All checkboxes on top of the certifier sign box and the certifier's cadre checkbox must be ticked.",
    )

    # 7. Date Validity (3 months / ~90 days)
    date_ok = False
    date_remark = "Issue date is missing or illegible."
    if form.issue_date_str:
        try:
            issue_dt = datetime.strptime(form.issue_date_str, "%d-%m-%Y").date()
            age_days = (reference_date - issue_dt).days
            if 0 <= age_days <= 90:
                date_ok = True
                date_remark = f"Valid ({form.issue_date_str}, {age_days} days old; limit 90 days)."
            elif age_days > 90:
                date_remark = f"Expired ({form.issue_date_str}, {age_days} days ago; limit is 3 months / 90 days)."
            else:
                date_remark = f"Invalid future date ({form.issue_date_str})."
        except ValueError:
            date_remark = f"Unrecognized date format: {form.issue_date_str}."
    record("3-Month Date Validity", date_ok, date_remark)

    # 8. Passport Photo Background
    photo_bg_ok = form.photo_present and not form.photo_has_dark_background
    record(
        "Passport Photo Light Background",
        photo_bg_ok,
        "Passport photo has a clean, light background."
        if photo_bg_ok
        else "Rejected: passport photo is missing or has a dark background.",
    )

    passed_count = sum(1 for c in checks if c["passed"])
    score = round((passed_count / len(checks)) * 100)
    status = "PASS" if len(issues) == 0 else "REJECT"

    return {
        "status": status,
        "score": score,
        "issues": issues,
        "checks": checks,
        "extracted_form_name": form_name,
        "official_url": "https://myaadhaar.uidai.gov.in/" if status == "PASS" else None,
    }
