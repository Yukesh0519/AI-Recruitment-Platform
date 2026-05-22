from fastapi import APIRouter

from app.services.vector_store import (
    search_resumes
)

router = APIRouter()

@router.get("/recruiter-chat")
def recruiter_chat(query: str):

    results = search_resumes(query)

    documents = results["documents"][0]

    metadatas = results["metadatas"][0]

    distances = results["distances"][0]

    if len(documents) == 0:

        return {

            "response":
                "No matching candidates found."
        }

    response_text = f"""

AI Recruiter Analysis

Job Requirement:
{query}

Top Matching Candidates:

"""

    for i in range(len(documents)):

        filepath = metadatas[i][
            "filepath"
        ]

        filename = filepath.split(
            "\\"
        )[-1]

        similarity = round(

            (1 - distances[i]) * 100,

            2
        )

        preview = documents[i][:300]

        response_text += f"""

Candidate:
{filename}

Match Score:
{similarity}%

Resume Highlights:
{preview}

------------------------------------

"""

    return {

        "response":
            response_text
    }