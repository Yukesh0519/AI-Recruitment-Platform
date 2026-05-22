import ollama

def generate_interview_questions(

    resume_text: str
):

    prompt = f"""

Based on this resume:

{resume_text}

Generate ONLY 10 interview questions.

Rules:
- One question per line
- Keep questions short
- Number each question
- Do not generate paragraph answers
- Do not explain anything

Example:

1. What is React?
2. Explain Docker containers.
3. What is FastAPI?
"""

    response = ollama.chat(

        model="phi3",

        messages=[

            {
                "role": "user",

                "content": prompt
            }
        ]
    )

    content = response["message"]["content"]

    # SPLIT LINES

    questions = content.split("\n")

    # CLEAN QUESTIONS

    cleaned_questions = [

        q.strip()

        for q in questions

        if q.strip()
    ]

    return cleaned_questions