from gemini_retry import call_gemini_with_retry

import asyncio, random
from google.genai.errors import APIError

async def call_gemini_with_retry(fn, max_retries=4):
    for attempt in range(max_retries):
        try:
            return await fn()
        except APIError as e:
            if e.code not in (429, 500, 503, 504) or attempt == max_retries - 1:
                raise
            delay = (1.5 ** attempt) + random.uniform(0.1, 0.6)
            await asyncio.sleep(delay)

from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware

import verifier

app = FastAPI(title="Aadhaar Certificate Pre-Screener API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "https://aadhaar-prescreener-7kmf.vercel.app",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

ALLOWED_MIME_TYPES = {"image/jpeg", "image/png", "image/webp"}


@app.get("/")
def health():
    return {"status": "ok", "service": "Aadhaar Pre-Screener API"}


@app.post("/verify-10th")
async def verify_tenth(file: UploadFile = File(...)):
    if file.content_type not in ALLOWED_MIME_TYPES:
        raise HTTPException(status_code=400, detail="Unsupported image format. Use JPEG, PNG, or WebP.")

    image_bytes = await file.read()
    if not image_bytes:
        raise HTTPException(status_code=400, detail="Uploaded file is empty.")

    try:
        student_name = await verifier.extract_tenth_name(image_bytes, file.content_type)
        return {"student_full_name": student_name}
    except HTTPException:
        raise
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"10th certificate verification failed: {exc}")


@app.post("/verify-application")
async def verify_application(
    tenth_name: str = Form(...),
    poa_document: str = Form(default=""),
    file: UploadFile = File(...),
):
    if file.content_type not in ALLOWED_MIME_TYPES:
        raise HTTPException(status_code=400, detail="Unsupported image format. Use JPEG, PNG, or WebP.")

    image_bytes = await file.read()
    if not image_bytes:
        raise HTTPException(status_code=400, detail="Uploaded file is empty.")

    try:
        report = await verifier.audit_application_form(
            image_bytes=image_bytes,
            mime_type=file.content_type,
            tenth_name=tenth_name.strip(),
            poa_document=poa_document.strip(),
        )
        return report
    except HTTPException:
        raise
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Application verification failed: {exc}")
