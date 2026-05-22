from fastapi import APIRouter
from fastapi import Depends

from app.services.resume_parser import (
    extract_text_from_pdf
)

from app.services.interview_service import (
    generate_interview_questions
)

from app.services.dependencies import (
    candidate_only
)

# IMPORTANT

router = APIRouter()

@router.get(
    "/generate-interview-questions"
)
def generate_questions(

    filepath: str,

    current_user = Depends(
        candidate_only
    )
):

    # EXTRACT RESUME TEXT

    resume_text = extract_text_from_pdf(
        filepath
    )

    # GENERATE QUESTIONS

    questions = generate_interview_questions(
        resume_text
    )

    # RETURN RESPONSE

    return {

        "questions":
            questions
    }