import ollama

def analyze_resume_with_ai(

    resume_text: str
):

    prompt = f"""

You are an ATS AI system.

Analyze this resume professionally.

Return:

1. ATS score out of 100
2. matched skills
3. missing skills
4. strengths
5. weaknesses
6. improvement suggestions

Resume:

{resume_text}

Return ONLY valid JSON.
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

    return response["message"]["content"]