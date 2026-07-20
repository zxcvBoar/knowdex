from reportlab.lib.pagesizes import letter
from reportlab.lib.units import inch
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer,
    Table,
    TableStyle,
    HRFlowable,
)

NAVY = colors.HexColor("#12172B")
ACCENT = colors.HexColor("#4C7CFF")
GRAY = colors.HexColor("#4B5266")
LIGHT_GRAY = colors.HexColor("#7A8199")

styles = getSampleStyleSheet()

name_style = ParagraphStyle(
    "Name", parent=styles["Normal"], fontName="Helvetica-Bold",
    fontSize=21, leading=25, textColor=NAVY, spaceAfter=3,
)
title_style = ParagraphStyle(
    "Title", parent=styles["Normal"], fontName="Helvetica",
    fontSize=10.5, leading=14, textColor=ACCENT, spaceAfter=5,
)
contact_style = ParagraphStyle(
    "Contact", parent=styles["Normal"], fontName="Helvetica",
    fontSize=8.5, leading=12, textColor=GRAY, spaceAfter=0,
)
section_style = ParagraphStyle(
    "Section", parent=styles["Normal"], fontName="Helvetica-Bold",
    fontSize=9.7, leading=12, textColor=NAVY, spaceBefore=6, spaceAfter=3,
    letterSpacing=0.6,
)
body_style = ParagraphStyle(
    "Body", parent=styles["Normal"], fontName="Helvetica",
    fontSize=8.4, textColor=NAVY, leading=11.3, spaceAfter=2,
)
entry_title_style = ParagraphStyle(
    "EntryTitle", parent=styles["Normal"], fontName="Helvetica-Bold",
    fontSize=9, leading=11.5, textColor=NAVY, spaceAfter=0,
)
entry_meta_style = ParagraphStyle(
    "EntryMeta", parent=styles["Normal"], fontName="Helvetica-Oblique",
    fontSize=8, leading=10.5, textColor=LIGHT_GRAY, spaceAfter=2,
)
bullet_style = ParagraphStyle(
    "Bullet", parent=styles["Normal"], fontName="Helvetica",
    fontSize=8.4, textColor=NAVY, leading=11, leftIndent=12,
    spaceAfter=1, bulletIndent=0,
)
skill_cat_style = ParagraphStyle(
    "SkillCat", parent=styles["Normal"], fontName="Helvetica-Bold",
    fontSize=8.4, textColor=NAVY, leading=11.3,
)
skill_val_style = ParagraphStyle(
    "SkillVal", parent=styles["Normal"], fontName="Helvetica",
    fontSize=8.4, textColor=GRAY, leading=11.3,
)

doc = SimpleDocTemplate(
    "public/Name_Resume.pdf",
    pagesize=letter,
    topMargin=0.45 * inch,
    bottomMargin=0.4 * inch,
    leftMargin=0.65 * inch,
    rightMargin=0.65 * inch,
    title="Kim Dexter Diano — Resume",
    author="Kim Dexter Diano",
)

story = []

story.append(Paragraph("Kim Dexter Diano", name_style))
story.append(Paragraph(
    "Computer Science Graduate &nbsp;|&nbsp; Full-Stack Developer &nbsp;|&nbsp; Backend Developer",
    title_style,
))
story.append(Paragraph(
    "dexter.diano03@gmail.com &nbsp;&bull;&nbsp; 0905 549 5120 &nbsp;&bull;&nbsp; "
    "github.com/zxcvboar &nbsp;&bull;&nbsp; linkedin.com/in/kim-dexter-diano-96b158321 "
    "&nbsp;&bull;&nbsp; Morong, Rizal, Philippines",
    contact_style,
))
story.append(Spacer(1, 5))
story.append(HRFlowable(width="100%", thickness=1.1, color=ACCENT, spaceAfter=2))

story.append(Paragraph("SUMMARY", section_style))
story.append(Paragraph(
    "Computer Science graduate with a solid foundation in software development, backend "
    "systems, and IT infrastructure. Experienced in building full-stack, role-based, "
    "database-driven applications — spanning web platforms, IoT, and embedded systems — with "
    "an emphasis on writing reliable, well-structured code. Looking for a backend-focused "
    "software or IT infrastructure role where I can keep learning and solving real problems.",
    body_style,
))

story.append(Paragraph("TECHNICAL SKILLS", section_style))
skills_data = [
    ("Languages", "Java, JavaScript, TypeScript, Python, C++, C, Kotlin"),
    ("Backend", "Node.js, Firebase, PHP, Supabase"),
    ("Frontend", "React, HTML, Material UI"),
    ("Databases", "MySQL, Firestore, PostgreSQL"),
    ("Core Concepts", "OOP, Data Structures, Problem Solving, System Design"),
    ("HCI & Design", "UI/UX Design, Wireframing, Usability Testing"),
    ("Networking", "Cisco Packet Tracer, LAN/WAN, Router & Switch Configuration"),
    ("IoT & Embedded", "Arduino, Sensors, Microcontrollers"),
    ("Tools", "Power BI, Excel"),
]
skill_rows = [
    [Paragraph(cat, skill_cat_style), Paragraph(val, skill_val_style)]
    for cat, val in skills_data
]
skill_table = Table(skill_rows, colWidths=[1.25 * inch, 5.6 * inch])
skill_table.setStyle(TableStyle([
    ("VALIGN", (0, 0), (-1, -1), "TOP"),
    ("TOPPADDING", (0, 0), (-1, -1), 1),
    ("BOTTOMPADDING", (0, 0), (-1, -1), 1),
    ("LEFTPADDING", (0, 0), (-1, -1), 0),
]))
story.append(skill_table)

story.append(Paragraph("EXPERIENCE", section_style))
story.append(Paragraph("Intern — College of Computer Studies, Tomas Claudio Colleges", entry_title_style))
story.append(Paragraph("Morong, Rizal &nbsp;&bull;&nbsp; January 2025 – May 2026", entry_meta_style))
for item in [
    "Mentored students through programming exercises and project work, helping debugging sessions turn into real understanding",
    "Partnered with faculty and fellow interns to work through day-to-day problems and ship practical, working solutions",
    "Streamlined documentation, data encoding, and reporting that academic staff relied on weekly",
    "Supported classroom and lab activities, building comfort coordinating with people alongside writing code",
]:
    story.append(Paragraph(f"&bull;&nbsp; {item}", bullet_style))

story.append(Paragraph("FEATURED PROJECTS", section_style))
projects_data = [
    ("Clinic Management System", "React, Firebase, Firestore",
     "Thesis project — patient management with QR/barcode check-in, inventory tracking, and reporting, supporting 4,200+ patient records."),
    ("Inventory Management System", "React, Firebase",
     "Led development of a department-scoped inventory system with role-based access, a full borrowing workflow, and reporting."),
    ("Vanta Academic System", "React, Firebase",
     "Five-role academic platform with QR attendance, grade management, and exportable reports."),
    ("Talent Bridge", "React, Firebase",
     "Architected a multi-role job platform with company-based structures, resume uploads, and customizable landing pages."),
    ("Tech Blitz", "React, Supabase — Ongoing",
     "Competitive coding and tournament platform with API-based game integration."),
    ("Fresh Start", "Mobile App — Personal Project",
     "Habit-tracking mobile app supporting vaping cessation and progress monitoring."),
]
for name, tech, desc in projects_data:
    story.append(Paragraph(f"{name} <font color='#7A8199'>— {tech}</font>", entry_title_style))
    story.append(Paragraph(desc, body_style))

story.append(Paragraph("EDUCATION", section_style))
story.append(Paragraph("Bachelor of Science in Computer Science — Tomas Claudio Colleges", entry_title_style))
story.append(Paragraph("Morong, Rizal &nbsp;&bull;&nbsp; 2023 – 2026", entry_meta_style))
story.append(Paragraph(
    "Dean&rsquo;s Lister (2023–2026) &bull; Algorithm Architect Award &bull; Gawad Tomas Claudio Award &bull; "
    "Student Leadership Excellence Award",
    body_style,
))
story.append(Paragraph(
    "Internal Vice President, ComSci Attitude (2024–2025) &bull; Organization Facilitator, Python ComSci (2025–2026)",
    body_style,
))

story.append(Paragraph("CERTIFICATIONS &amp; SEMINARS", section_style))
for cert in [
    "Civil Service Professional Eligibility — August 2025",
    "System Development Series (101–105): payroll and salary systems, project evaluation, biometrics and facial recognition",
    "Database Structure &amp; SQL Training: data relationships, joins, and database fundamentals",
    "Strengthening Human Firewalls Towards Cyber Resilience — cybersecurity awareness seminar",
]:
    story.append(Paragraph(f"&bull;&nbsp; {cert}", bullet_style))

doc.build(story)
print("Resume generated at public/Name_Resume.pdf")
