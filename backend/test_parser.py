from app.services.resume_parser import extract_text_from_pdf

text = extract_text_from_pdf(
    "uploads/NARMADHA RM - HSBC.pdf"
)

print(text)