from fastapi import APIRouter

from app.services.vector_store import (
    search_resumes
)

router = APIRouter()

@router.get("/search-resumes")
def semantic_search(query: str):

    results = search_resumes(query)

    documents = results["documents"][0]

    metadatas = results["metadatas"][0]

    distances = results["distances"][0]

    formatted_results = []

    for i in range(len(documents)):

        similarity = max(

            0,

            round(
                (1 - distances[i]) * 100,
                2
            )
        )

        formatted_results.append({

            "candidate":
                metadatas[i]["filepath"],

            "resume":
                documents[i],

            "score":
                similarity
        })

    return {

        "results":
            formatted_results
    }