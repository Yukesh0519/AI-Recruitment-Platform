from fastapi import APIRouter
from fastapi import Depends

from app.services.resume_parser import (
    extract_text_from_pdf
)

from app.services.ats_service import (
    calculate_ats_score
)

from app.services.pdf_service import (
    generate_ats_report
)

from app.services.dependencies import (
    candidate_only
)

router = APIRouter()

@router.get("/analyze-resume")
def analyze_resume(

    filepath: str,

    current_user = Depends(
        candidate_only
    )
):

    # EXTRACT RESUME TEXT

    resume_text = extract_text_from_pdf(
        filepath
    )

    # ATS ANALYSIS

    ats_result = calculate_ats_score(
        resume_text
    )

    # GENERATE PDF REPORT

    report_path = generate_ats_report(

        filepath,

        ats_result["ats_score"],

        ats_result["matched_skills"],

        resume_text[:1000]
    )

    # RETURN RESPONSE

    return {

        "ats_score":
            ats_result["ats_score"],

        "matched_skills":
            ats_result["matched_skills"],

        "preview":
            resume_text[:1000],

        "report_path":
            report_path
    }