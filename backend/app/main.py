from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
from app.routes.search_routes import router as search_router
from app.routes.resume_routes import router as resume_router
from app.routes.analysis_routes import router as analysis_router
from app.routes.chat_routes import router as chat_router
from app.routes.ats_routes import router as ats_router
from app.database.db import Base
from app.database.db import engine
from app.routes.job_match_routes import (
    router as job_match_router
)
from app.routes.auth_routes import (
    router as auth_router
)
Base.metadata.create_all(
    bind=engine
)
from app.routes.dashboard_routes import (
    router as dashboard_router
)
from app.routes.interview_routes import (
    router as interview_router
)


app = FastAPI()
app.mount(

    "/uploads",

    StaticFiles(directory="uploads"),

    name="uploads"
)

origins = [
    "http://localhost:5173",
]

app.add_middleware(

    CORSMiddleware,

    allow_origins=[
        "http://localhost:5173"
    ],

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"],
)


app.include_router(resume_router)
app.include_router(analysis_router)
app.include_router(search_router)
app.include_router(chat_router)
app.include_router(ats_router)
app.include_router(auth_router)
app.include_router(job_match_router)
app.include_router(dashboard_router) 
app.include_router(
    interview_router
)
app.mount(

    "/reports",

    StaticFiles(directory="reports"),

    name="reports"
)
@app.get("/")
def home():
    return {
        "message": "Backend Running Successfully"
    }