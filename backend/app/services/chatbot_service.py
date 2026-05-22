import ollama

from app.services.vector_store import (
    search_resumes
)

def recruiter_chat(query: str):

    # SEARCH RELEVANT RESUMES

    results = search_resumes(query)

    documents = results.get(
        "documents",
        [[]]
    )[0]

    # COMBINE RESUMES

    combined_resumes = "\n\n".join(
        documents
    )

    # AI PROMPT

    prompt = f"""

You are an AI recruitment assistant.

Based on these resumes:

{combined_resumes}

Answer this recruiter question:

{query}

Give a professional recruiter-style response.
"""

    # OLLAMA RESPONSE

    response = ollama.chat(

        model="phi3",

        messages=[

            {
                "role": "user",

                "content": prompt
            }
        ]
    )

    return response["message"]["content"]