import re

def extract_resume_info(resume_text):

    # Extract email

    email_pattern = r"[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}"

    email_match = re.search(
        email_pattern,
        resume_text
    )

    email = (
        email_match.group()
        if email_match
        else "Not Found"
    )

    # Extract phone number

    phone_pattern = r"\+?\d[\d -]{8,}\d"

    phone_match = re.search(
        phone_pattern,
        resume_text
    )

    phone = (
        phone_match.group()
        if phone_match
        else "Not Found"
    )

    # Extract name

    lines = resume_text.split("\n")

    name = "Unknown Candidate"

    for line in lines[:10]:

        line = line.strip()

        if len(line.split()) <= 4 and len(line) > 2:

            if "@" not in line:

                name = line

                break

    return {

        "name": name,

        "email": email,

        "phone": phone
    }