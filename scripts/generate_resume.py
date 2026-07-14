"""
Generates a clean, professional one-page resume PDF from the same content
used in the portfolio site. Output: public/resume.pdf

This is a placeholder resume built from the information provided for the
portfolio. Replace public/resume.pdf with your own file at any time —
the Download Resume button just links to that path.
"""

from reportlab.lib.pagesizes import letter
from reportlab.lib.units import inch
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_LEFT
from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer,
    Table,
    TableStyle,
    HRFlowable,
)
from pathlib import Path

NAVY = colors.HexColor("#12172B")
ACCENT = colors.HexColor("#4C7CFF")
GRAY = colors.HexColor("#4B5266")
LIGHT_GRAY = colors.HexColor("#7A8199")

styles = getSampleStyleSheet()

name_style = ParagraphStyle(
    "Name", parent=styles["Normal"], fontName="Helvetica-Bold",
    fontSize=22, leading=27, textColor=NAVY, spaceAfter=4,
)
title_style = ParagraphStyle(
    "Title", parent=styles["Normal"], fontName="Helvetica",
    fontSize=11, leading=15, textColor=ACCENT, spaceAfter=6,
)
contact_style = ParagraphStyle(
    "Contact", parent=styles["Normal"], fontName="Helvetica",
    fontSize=9, leading=13, textColor=ACCENT, spaceAfter=0,
)
section_style = ParagraphStyle(
    "Section", parent=styles["Normal"], fontName="Helvetica-Bold",
    fontSize=10.5, leading=13, textColor=NAVY, spaceBefore=9, spaceAfter=4,
    letterSpacing=0.6,
)
body_style = ParagraphStyle(
    "Body", parent=styles["Normal"], fontName="Helvetica",
    fontSize=9, textColor=NAVY, leading=12.5, spaceAfter=3,
)
entry_title_style = ParagraphStyle(
    "EntryTitle", parent=styles["Normal"], fontName="Helvetica-Bold",
    fontSize=9.5, leading=12.5, textColor=NAVY, spaceAfter=0,
)
entry_meta_style = ParagraphStyle(
    "EntryMeta", parent=styles["Normal"], fontName="Helvetica-Oblique",
    fontSize=8.5, leading=11.5, textColor=LIGHT_GRAY, spaceAfter=2,
)
bullet_style = ParagraphStyle(
    "Bullet", parent=styles["Normal"], fontName="Helvetica",
    fontSize=9, textColor=NAVY, leading=12, leftIndent=12,
    spaceAfter=1, bulletIndent=0,
)
skill_cat_style = ParagraphStyle(
    "SkillCat", parent=styles["Normal"], fontName="Helvetica-Bold",
    fontSize=9, textColor=NAVY, leading=12.5,
)
skill_val_style = ParagraphStyle(
    "SkillVal", parent=styles["Normal"], fontName="Helvetica",
    fontSize=9, textColor=GRAY, leading=12.5,
)

output_path = Path(__file__).resolve().parents[1] / "public" / "Diano-KimDexter_Resume.pdf"
output_path.parent.mkdir(parents=True, exist_ok=True)

doc = SimpleDocTemplate(
    str(output_path),
    pagesize=letter,
    topMargin=0.45 * inch,
    bottomMargin=0.4 * inch,
    leftMargin=0.65 * inch,
    rightMargin=0.65 * inch,
    title="Kim Dexter Diano — Resume",
    author="Kim Dexter Diano",
)

story = []

# Header
story.append(Paragraph("Kim Dexter Diano", name_style))
story.append(Paragraph(
    "Computer Science Graduate &nbsp;|&nbsp; Full-Stack Developer &nbsp;|&nbsp; Backend Developer",
    title_style,
))
story.append(Paragraph(
    "dexter.diano03@gmail.com &nbsp;&bull;&nbsp; 0905 549 5120 &nbsp;&bull;&nbsp; "
    "github.com/ &nbsp;&bull;&nbsp; linkedin.com/",
    contact_style,
))
story.append(Spacer(1, 5))
story.append(HRFlowable(width="100%", thickness=1.1, color=ACCENT, spaceAfter=2))

# Summary
story.append(Paragraph("SUMMARY", section_style))
story.append(Paragraph(
    "Computer Science graduate with strong foundations in software development, backend systems, and IT infrastructure."
    "Experienced in Java, JavaScript, Node.js Firebase, and full-stack web-based multiple role-based database-driven"
    "applications with real-world simulations using high-technological infrastructure, IoT, and embedded systems. Seeking a"
    "backend systems focused role in software or IT infrastructure.",
    body_style,
))

# Skills
story.append(Paragraph("TECHNICAL SKILLS", section_style))
skills_data = [
    ("Languages", "Java, JavaScript, TypeScript, PHP, Python, Kotlin, C, C#"),
    ("Frontend", "React, HTML5, CSS3, Material UI"),
    ("Backend", "Node.js, Firebase, PHP"),
    ("Database", "MySQL, PostgreSQL, Firestore, Supabase"),
    ("Tools", "Git, GitHub, VS Code, Power BI, Excel, Cisco Packet Tracer"),
    ("Concepts", "REST APIs, OOP, Data Structures, System Design, RBAC, Database Design"),
]
skill_rows = [
    [Paragraph(cat, skill_cat_style), Paragraph(val, skill_val_style)]
    for cat, val in skills_data
]
skill_table = Table(skill_rows, colWidths=[1.15 * inch, 5.7 * inch])
skill_table.setStyle(TableStyle([
    ("VALIGN", (0, 0), (-1, -1), "TOP"),
    ("TOPPADDING", (0, 0), (-1, -1), 1),
    ("BOTTOMPADDING", (0, 0), (-1, -1), 1),
    ("LEFTPADDING", (0, 0), (-1, -1), 0),
]))
story.append(skill_table)

# Experience
story.append(Paragraph("EXPERIENCE", section_style))
story.append(Paragraph("Intern — College of Computer Studies, Tomas Claudio Colleges", entry_title_style))
story.append(Paragraph("January 2025 – May 2026", entry_meta_style))
for item in [
    "Provided technical support for faculty and student systems",
    "Prepared and maintained technical documentation",
    "Assisted students with lab and programming coursework",
    "Supported development and maintenance of internal programs",
    "Handled administrative and records-related tasks",
]:
    story.append(Paragraph(f"&bull;&nbsp; {item}", bullet_style))

# Projects
story.append(Paragraph("FEATURED PROJECTS", section_style))
projects_data = [
    ("Clinic Management System", "React, Firebase, Firestore",
     "Patient management, QR/barcode check-in, inventory, dashboard, and reports — 4,200+ patient records."),
    ("Inventory Management System", "React, Firebase",
     "Department-based inventory, borrowing workflow, reports, and role management."),
    ("Vanta Academic System", "React, Firebase",
     "QR attendance, grade management, exportable reports, five user roles."),
    ("Talent Bridge", "React, Firebase",
     "Multi-role job portal with company management, resume uploads, and landing pages."),
    ("Tech Blitz", "React, Supabase",
     "Competitive coding and tournament platform."),
    ("Fresh Start", "Mobile App",
     "Habit-tracking application supporting vaping cessation."),
]
for name, tech, desc in projects_data:
    story.append(Paragraph(f"{name} <font color='#7A8199'>— {tech}</font>", entry_title_style))
    story.append(Paragraph(desc, body_style))

# Education
story.append(Paragraph("EDUCATION", section_style))
story.append(Paragraph("Bachelor of Science in Computer Science — Tomas Claudio Colleges", entry_title_style))
story.append(Paragraph("2023 – 2026", entry_meta_style))
story.append(Paragraph(
    "Dean&rsquo;s Lister &bull; Algorithm Architect Award &bull; Gawad Tomas Claudio Award &bull; "
    "Student Leadership Excellence Award",
    body_style,
))

# Certifications
story.append(Paragraph("CERTIFICATIONS | SEMINARS | TRAININGS", section_style))
for cert in [
    "Civil Service Professional Eligibility",
    "Strengthening Human Firewalls Towards Cyber Resilience",
    "Training on Database Structure and SQL",
    "System Development Series (101–105)",
]:
    story.append(Paragraph(f"&bull;&nbsp; {cert}", bullet_style))

if __name__ == "__main__":
    doc.build(story)
    print(f"Resume generated at {output_path}")
