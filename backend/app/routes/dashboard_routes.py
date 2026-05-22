from fastapi import APIRouter

from app.services.vector_store import (
    debug_collection
)

router = APIRouter()

@router.get("/dashboard-stats")
def dashboard_stats():

    data = debug_collection()

    return {

        "total_resumes":
            len(data["ids"]),

        "data":
            data
    }