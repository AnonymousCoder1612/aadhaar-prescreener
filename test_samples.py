import json
from pathlib import Path
from verifier import extract_certificate_fields, evaluate_certificate

SAMPLES_DIR = Path("samples")

results = []
for img_path in sorted(SAMPLES_DIR.iterdir()):
    if img_path.suffix.lower() in [".jpg", ".jpeg", ".png", ".webp"]:
        mime = "image/png" if img_path.suffix.lower() == ".png" else "image/jpeg"
        print(f"Testing {img_path.name} ...")
        extracted = extract_certificate_fields(img_path.read_bytes(), mime_type=mime)
        verdict = evaluate_certificate(extracted)
        results.append({
            "file": img_path.name,
            "status": verdict["status"],
            "score": verdict["score"],
            "issue_date": extracted.issue_date_str,
            "issues": verdict["issues"],
            "warnings": verdict["warnings"],
        })

Path("eval_report.json").write_text(json.dumps(results, indent=2), encoding="utf-8")
print(f"\nDone! Saved {len(results)} results to eval_report.json")
