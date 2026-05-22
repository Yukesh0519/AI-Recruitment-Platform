from app.services.vector_store import (
    collection
)
from app.services.resume_info_extractor import (
    extract_resume_info
)
def match_job_description(job_description):

    results = collection.get()

    matched_candidates = []

    job_lower = job_description.lower()

    required_skills = [

        "python",
        "react",
        "javascript",
        "sql",
        "aws",
        "docker",
        "fastapi",
        "node.js",
        "machine learning",
        "ai"
    ]

    for document in results["documents"]:

        resume_lower = document.lower()
        candidate_info = extract_resume_info(
    document
)
        matched_skills = []

        missing_skills = []

        score = 0

        for skill in required_skills:

            if skill in job_lower:

                if skill in resume_lower:

                    matched_skills.append(skill)

                    score += 10

                else:

                    missing_skills.append(skill)

        score = min(score, 100)

        matched_candidates.append({

    "name":
        candidate_info["name"],

    "email":
        candidate_info["email"],

    "phone":
        candidate_info["phone"],

    "match_percentage":
        score,

    "matched_skills":
        matched_skills,

    "missing_skills":
        missing_skills,

    "resume_preview":
        document[:500]
})

    matched_candidates.sort(

        key=lambda x: x["match_percentage"],

        reverse=True
    )

    return matched_candidates