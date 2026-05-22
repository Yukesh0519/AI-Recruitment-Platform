def calculate_ats_score(resume_text):

    score = 0

    matched_skills = []

    # Skills list

    skills = [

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

    # Education keywords

    education_keywords = [

        "b.tech",
        "m.tech",
        "bachelor",
        "master",
        "computer science"
    ]

    # Experience keywords

    experience_keywords = [

        "internship",
        "project",
        "experience",
        "developer",
        "engineer"
    ]

    resume_lower = resume_text.lower()

    # Skill scoring

    for skill in skills:

        if skill in resume_lower:

            score += 5

            matched_skills.append(skill)

    # Education scoring

    for edu in education_keywords:

        if edu in resume_lower:

            score += 10

            break

    # Experience scoring

    for exp in experience_keywords:

        if exp in resume_lower:

            score += 10

            break

    # Resume length scoring

    word_count = len(
        resume_text.split()
    )

    if word_count > 300:

        score += 15

    elif word_count > 150:

        score += 10

    else:

        score += 5

    # Formatting score

    if "\n" in resume_text:

        score += 10

    # Cap at 100

    score = min(score, 100)

    return {

        "ats_score": score,

        "matched_skills": matched_skills
    }