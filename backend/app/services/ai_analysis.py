import ollama

def analyze_resume(
    resume_text,
    job_description
):

    prompt = f"""
    Analyze this resume against the job description.

    Resume:
    {resume_text}

    Job Description:
    {job_description}

    Give:
    1. ATS Score out of 100
    2. Matching skills
    3. Missing skills
    4. Improvement suggestions
    """

    response = ollama.chat(
        model='llama3',
        messages=[
            {
                'role': 'user',
                'content': prompt,
            }
        ]
    )

    return response['message']['content']