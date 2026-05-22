from fastapi import APIRouter

from app.services.vector_store import (
    search_resumes
)

router = APIRouter()

@router.post("/match-job-description")
def match_job_description(data: dict):

    job_description = data.get(
        "job_description",
        ""
    )

    results = search_resumes(
        job_description
    )

    matches = []

    documents = results.get(
        "documents",
        [[]]
    )[0]

    metadatas = results.get(
        "metadatas",
        [[]]
    )[0]

    distances = results.get(
        "distances",
        [[]]
    )[0]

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

        matches.append({

            "candidate":
                filename,

            "match_percentage":
                similarity
        })

    return {

        "matches":
            matches
    }