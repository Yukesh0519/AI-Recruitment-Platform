from fastapi import APIRouter
from fastapi import UploadFile
from fastapi import File

import os

from app.services.resume_parser import (
    extract_text_from_pdf
)

from app.services.vector_store import (
    store_resume_embedding
)

router = APIRouter()

UPLOAD_DIR = "uploads"

os.makedirs(
    UPLOAD_DIR,
    exist_ok=True
)

@router.post("/upload-resume")
async def upload_resume(

    file: UploadFile = File(...)
):

    filepath = os.path.join(

        UPLOAD_DIR,

        file.filename
    )

    with open(filepath, "wb") as f:

        content = await file.read()

        f.write(content)

    resume_text = extract_text_from_pdf(
        filepath
    )

    store_resume_embedding(

        filepath,

        resume_text
    )

    return {

        "message":
            "Resume uploaded successfully",

        "filepath":
            filepath
    }