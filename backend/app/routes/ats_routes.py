import os
from fastapi import APIRouter
from fastapi import Depends

from app.services.resume_parser import (
    extract_text_from_pdf
)

from app.services.pdf_service import (
    generate_ats_report
)

from app.services.dependencies import (
    candidate_only
)

from app.services.advanced_ats_service import (
    analyze_resume_with_ai
)

import json

router = APIRouter()

@router.get("/analyze-resume")
def analyze_resume(

    filepath: str,

    current_user = Depends(
        candidate_only
    )
):

    # EXTRACT RESUME TEXT

    

    full_path = os.path.join(

    os.getcwd(),

    filepath
    )

    resume_text = extract_text_from_pdf(
    full_path
    )

    # AI ATS ANALYSIS

    ai_response = analyze_resume_with_ai(
        resume_text
    )

    # CONVERT JSON STRING TO PYTHON DICT

    analysis = json.loads(
        ai_response
    )

    # GENERATE PDF REPORT

    report_path = generate_ats_report(

        full_path,

        analysis["ats_score"],

        analysis["matched_skills"],

        resume_text[:1000]
    )

    # RETURN FINAL RESPONSE

    return {

        "ats_score":
            analysis["ats_score"],

        "matched_skills":
            analysis["matched_skills"],

        "missing_skills":
            analysis["missing_skills"],

        "strengths":
            analysis["strengths"],

        "weaknesses":
            analysis["weaknesses"],

        "suggestions":
            analysis["suggestions"],

        "preview":
            resume_text[:1000],

        "report_path":
            report_path
    }