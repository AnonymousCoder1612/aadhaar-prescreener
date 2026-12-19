from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from verifier import (
    extract_tenth_certificate,
    extract_application_form,
    evaluate_full_submission,
)

app = FastAPI(title="Aadhaar Certificate Pre-Screener API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def health():
    return {"status": "ok", "service": "Aadhaar Pre-Screener API"}


@app.post("/verify-10th")
async def verify_tenth(file: UploadFile = File(...)):
    if file.content_type not in ["image/jpeg", "image/png", "image/webp"]:
        raise HTTPException(status_code=400, detail="Only JPEG, PNG, or WebP images are supported.")
    try:
        image_bytes = await file.read()
        data = extract_tenth_certificate(image_bytes, mime_type=file.content_type)
        if not data.is_tenth_certificate or not data.student_full_name:
            raise HTTPException(
                status_code=400,
                detail="Could not recognize a valid 10th Class Certificate or read the student's full name.",
            )
        return {"student_full_name": data.student_full_name}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/verify-application")
async def verify_application(
    tenth_name: str = Form(...),
    file: UploadFile = File(...),
):
    if file.content_type not in ["image/jpeg", "image/png", "image/webp"]:
        raise HTTPException(status_code=400, detail="Only JPEG, PNG, or WebP images are supported.")
    try:
        image_bytes = await file.read()
        form_data = extract_application_form(image_bytes, mime_type=file.content_type)
        return evaluate_full_submission(tenth_name=tenth_name, form=form_data)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
