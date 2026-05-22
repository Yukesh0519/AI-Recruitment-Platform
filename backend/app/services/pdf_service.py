from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer
)

from reportlab.lib.styles import (
    getSampleStyleSheet
)

from reportlab.lib.pagesizes import letter

import os

def generate_ats_report(

    filepath,

    ats_score,

    matched_skills,

    preview
):

    os.makedirs(
        "reports",
        exist_ok=True
    )

    filename = os.path.basename(
        filepath
    ).replace(".pdf", "_ATS_Report.pdf")

    report_path = os.path.join(
        "reports",
        filename
    )

    doc = SimpleDocTemplate(

        report_path,

        pagesize=letter
    )

    styles = getSampleStyleSheet()

    elements = []

    title = Paragraph(

        "<b>AI ATS Resume Report</b>",

        styles["Title"]
    )

    elements.append(title)

    elements.append(
        Spacer(1, 20)
    )

    ats = Paragraph(

        f"<b>ATS Score:</b> {ats_score}%",

        styles["BodyText"]
    )

    elements.append(ats)

    elements.append(
        Spacer(1, 12)
    )

    skills = Paragraph(

        f"<b>Matched Skills:</b> {', '.join(matched_skills)}",

        styles["BodyText"]
    )

    elements.append(skills)

    elements.append(
        Spacer(1, 12)
    )

    preview_text = Paragraph(

        f"<b>Resume Preview:</b><br/><br/>{preview}",

        styles["BodyText"]
    )

    elements.append(preview_text)

    doc.build(elements)

    return report_path