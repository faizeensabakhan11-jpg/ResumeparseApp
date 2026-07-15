"""
Resume Parser Engine
Extracts structured data from resume text using spaCy NER, regex, and keyword matching.
"""

import re
import os
import fitz  # PyMuPDF
import docx2txt
import spacy

# Load spaCy model
try:
    nlp = spacy.load("en_core_web_sm")
except OSError:
    print("Downloading spaCy model 'en_core_web_sm'...")
    from spacy.cli import download
    download("en_core_web_sm")
    nlp = spacy.load("en_core_web_sm")

# ─── Skills Database ──────────────────────────────────────────────────────────

SKILLS_DB = [
    # Programming Languages
    "python", "java", "javascript", "typescript", "c", "c++", "c#", "ruby", "go",
    "golang", "rust", "swift", "kotlin", "php", "scala", "r", "matlab", "perl",
    "haskell", "lua", "dart", "objective-c", "shell", "bash", "powershell",
    # Web Frontend
    "html", "css", "react", "reactjs", "react.js", "angular", "angularjs", "vue",
    "vuejs", "vue.js", "next.js", "nextjs", "nuxt.js", "svelte", "jquery",
    "bootstrap", "tailwind", "tailwindcss", "sass", "less", "webpack", "vite",
    "redux", "graphql", "rest", "restful", "ajax", "responsive design",
    # Web Backend
    "node.js", "nodejs", "express", "express.js", "django", "flask", "fastapi",
    "spring", "spring boot", "asp.net", ".net", "rails", "ruby on rails",
    "laravel", "nestjs", "gin", "fiber",
    # Databases
    "sql", "mysql", "postgresql", "postgres", "mongodb", "sqlite", "oracle",
    "redis", "cassandra", "dynamodb", "firebase", "supabase", "neo4j",
    "elasticsearch", "mariadb", "couchdb",
    # Cloud & DevOps
    "aws", "amazon web services", "azure", "gcp", "google cloud", "docker",
    "kubernetes", "k8s", "terraform", "ansible", "jenkins", "ci/cd", "github actions",
    "gitlab ci", "circleci", "heroku", "vercel", "netlify", "nginx", "apache",
    "linux", "unix", "devops", "cloud computing",
    # Data Science & ML
    "machine learning", "deep learning", "artificial intelligence", "ai", "ml",
    "tensorflow", "pytorch", "keras", "scikit-learn", "sklearn", "pandas", "numpy",
    "matplotlib", "seaborn", "plotly", "jupyter", "nlp", "natural language processing",
    "computer vision", "opencv", "data analysis", "data science", "data engineering",
    "big data", "hadoop", "spark", "apache spark", "tableau", "power bi",
    # Tools & Platforms
    "git", "github", "gitlab", "bitbucket", "jira", "confluence", "slack",
    "trello", "figma", "photoshop", "illustrator", "vs code", "intellij",
    "postman", "swagger", "linux", "macos", "windows",
    # Mobile
    "android", "ios", "react native", "flutter", "xamarin", "ionic", "swift ui",
    # Other Technical
    "api", "microservices", "agile", "scrum", "kanban", "tdd", "unit testing",
    "integration testing", "selenium", "cypress", "jest", "mocha",
    "data structures", "algorithms", "oop", "object oriented programming",
    "design patterns", "system design", "blockchain", "web3", "solidity",
    # Soft Skills
    "leadership", "communication", "teamwork", "problem solving", "critical thinking",
    "project management", "time management", "presentation", "mentoring",
    "collaboration", "analytical skills", "strategic planning",
]

# ─── Degree Patterns ──────────────────────────────────────────────────────────

DEGREE_PATTERNS = [
    r"(?:Bachelor|B\.?S\.?|B\.?A\.?|B\.?Tech|B\.?E\.?|B\.?Sc|B\.?Com|BBA|BCA)",
    r"(?:Master|M\.?S\.?|M\.?A\.?|M\.?Tech|M\.?E\.?|M\.?Sc|M\.?Com|MBA|MCA)",
    r"(?:Ph\.?D\.?|Doctorate|Doctor of Philosophy)",
    r"(?:Diploma|Associate|Certificate)",
    r"(?:High School|Intermediate|Matriculation|12th|10th|CBSE|ICSE|State Board|SSC|HSC)",
    r"(?:Bachelor of (?:Science|Arts|Technology|Engineering|Commerce|Business))",
    r"(?:Master of (?:Science|Arts|Technology|Engineering|Commerce|Business))",
    r"(?:B\.?S\.? in|B\.?A\.? in|M\.?S\.? in|M\.?A\.? in)",
]

# ─── Section Headers ─────────────────────────────────────────────────────────

EDUCATION_HEADERS = [
    "education", "academic", "qualifications", "academic background",
    "educational background", "academic qualifications", "schooling",
]

EXPERIENCE_HEADERS = [
    "experience", "work experience", "professional experience", "employment",
    "work history", "career history", "professional background", "internship",
    "internships", "projects", "professional summary",
]

SUMMARY_HEADERS = [
    "summary", "objective", "about me", "profile", "professional summary",
    "career objective", "personal statement", "about", "overview",
]


# ─── Text Extraction ─────────────────────────────────────────────────────────

def extract_text_from_pdf(file_path):
    """Extract text from a PDF file using PyMuPDF."""
    text = ""
    try:
        doc = fitz.open(file_path)
        for page in doc:
            text += page.get_text()
        doc.close()
    except Exception as e:
        raise ValueError(f"Failed to extract text from PDF: {str(e)}")
    return text


def extract_text_from_docx(file_path):
    """Extract text from a DOCX file using docx2txt."""
    try:
        text = docx2txt.process(file_path)
    except Exception as e:
        raise ValueError(f"Failed to extract text from DOCX: {str(e)}")
    return text


def extract_text(file_path):
    """Extract text from a resume file (PDF or DOCX)."""
    ext = os.path.splitext(file_path)[1].lower()
    if ext == ".pdf":
        return extract_text_from_pdf(file_path)
    elif ext in [".docx", ".doc"]:
        return extract_text_from_docx(file_path)
    else:
        raise ValueError(f"Unsupported file format: {ext}")


# ─── Field Extraction ────────────────────────────────────────────────────────

def clean_line_for_name(line):
    # Remove email
    line = re.sub(r"[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}", "", line)
    # Remove phone numbers
    line = re.sub(r"(?:\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}", "", line)
    line = re.sub(r"(?:\+?\d{1,3}[-.\s]?)?\d{5}[-.\s]?\d{5}", "", line)
    line = re.sub(r"(?:\+?\d{1,3}[-.\s]?)?\d{10,12}", "", line)
    line = re.sub(r"\+\d{1,3}", "", line)
    # Remove separators
    line = re.sub(r"[|,\-/•:()]", " ", line)
    # Remove multiple spaces
    line = re.sub(r"\s+", " ", line).strip()
    return line


def extract_name(text):
    """Extract candidate name using spaCy NER and cleaning filters."""
    # Clean the first few lines of any phone numbers, email, links to avoid bad matching
    first_lines = []
    for line in text.strip().split("\n")[:10]:
        line_clean = line.strip()
        if not line_clean:
            continue
        cleaned = clean_line_for_name(line_clean)
        # Skip if empty or too short
        if not cleaned or len(cleaned) < 2:
            continue
        if "http" in cleaned.lower() or ".com" in cleaned.lower():
            continue
        first_lines.append(cleaned)
        
    first_lines_text = "\n".join(first_lines[:5])
    doc = nlp(first_lines_text)

    for ent in doc.ents:
        if ent.label_ == "PERSON":
            name = ent.text.strip()
            name = name.replace("\n", " ").strip()
            # Verify name contains only letters/spaces/dots and is reasonable size
            if 2 < len(name) < 50 and not any(c.isdigit() for c in name) and "+" not in name:
                bad_words = ["resume", "curriculum", "vitae", "cv", "page", "contact", "email", "phone"]
                if not any(bw in name.lower() for bw in bad_words):
                    return name

    # Fallback: first non-empty cleaned line that contains 2-4 words
    for line in first_lines:
        words = line.split()
        if 1 < len(words) <= 4 and all(w.replace(".", "").isalpha() for w in words):
            return line

    return None


def extract_email(text):
    """Extract email address using regex."""
    pattern = r"[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}"
    match = re.search(pattern, text)
    return match.group(0) if match else None


def extract_phone(text):
    """Extract phone number using regex (supports international formats)."""
    patterns = [
        r"(?:\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}",
        r"(?:\+?\d{1,3}[-.\s]?)?\d{5}[-.\s]?\d{5}",
        r"(?:\+?\d{1,3}[-.\s]?)?\d{10,12}",
    ]
    for pattern in patterns:
        match = re.search(pattern, text)
        if match:
            phone = match.group(0).strip()
            # Ensure it looks like a real phone number (at least 10 digits)
            digits = re.sub(r"\D", "", phone)
            if len(digits) >= 10:
                return phone
    return None


def extract_skills(text):
    """Extract skills by matching against skills database."""
    text_lower = text.lower()
    found_skills = []

    for skill in SKILLS_DB:
        # Use word boundary matching for short skills to avoid false positives
        if len(skill) <= 2:
            pattern = r"\b" + re.escape(skill) + r"\b"
            if re.search(pattern, text_lower):
                found_skills.append(skill.upper())
        else:
            if skill in text_lower:
                # Capitalize properly
                found_skills.append(skill.title() if " " in skill else skill.capitalize())

    # Remove duplicates while preserving order
    seen = set()
    unique_skills = []
    for s in found_skills:
        s_lower = s.lower()
        if s_lower not in seen:
            seen.add(s_lower)
            unique_skills.append(s)

    return unique_skills


def extract_section(text, headers):
    """Extract a section from resume text based on header keywords."""
    lines = text.split("\n")
    section_lines = []
    in_section = False

    # All possible section headers to detect section boundaries
    all_headers = EDUCATION_HEADERS + EXPERIENCE_HEADERS + SUMMARY_HEADERS + [
        "skills", "technical skills", "certifications", "awards",
        "publications", "references", "languages", "hobbies", "interests",
        "achievements", "volunteer", "activities",
    ]

    for line in lines:
        line_stripped = line.strip()
        line_lower = line_stripped.lower()

        if not in_section:
            # Check if this line is a target section header
            for header in headers:
                if header in line_lower and len(line_stripped) < 60:
                    in_section = True
                    break
        else:
            # Check if we've hit a new section
            is_new_section = False
            for header in all_headers:
                if (header in line_lower and header not in [h for h in headers]
                        and len(line_stripped) < 60):
                    is_new_section = True
                    break

            if is_new_section:
                break

            if line_stripped:
                section_lines.append(line_stripped)

    return "\n".join(section_lines) if section_lines else None


def extract_education(text):
    """Extract education details from resume."""
    section = extract_section(text, EDUCATION_HEADERS)
    education_entries = []

    # Also search entire text for degree patterns
    search_text = section if section else text

    for pattern in DEGREE_PATTERNS:
        matches = re.finditer(pattern, search_text, re.IGNORECASE)
        for match in matches:
            # Get the context around the match (the full line)
            start = max(0, search_text.rfind("\n", 0, match.start()) + 1)
            end = search_text.find("\n", match.end())
            if end == -1:
                end = len(search_text)
            context = search_text[start:end].strip()
            # Clean spaces
            context = re.sub(r"\s+", " ", context)
            if context and context not in education_entries:
                education_entries.append(context)

    # If we found a section but no degree patterns, return the section lines
    if not education_entries and section:
        education_entries = [re.sub(r"\s+", " ", line.strip()) for line in section.split("\n") if line.strip()]

    # Intelligent sorting from low to high: School (0) -> Diploma (1) -> UG (2) -> PG (3) -> PhD (4)
    def get_education_level(entry):
        entry_lower = entry.lower()
        if any(x in entry_lower for x in ["phd", "ph.d", "doctorate", "doctor of philosophy"]):
            return 4
        if any(x in entry_lower for x in ["master", "m.tech", "m.e.", "m.sc", "m.com", "mba", "mca", "m.s.", "postgraduate", "post graduate"]):
            return 3
        if any(x in entry_lower for x in ["bachelor", "b.tech", "b.e.", "b.sc", "b.com", "bba", "bca", "b.a.", "undergraduate", "graduate"]):
            return 2
        if "diploma" in entry_lower:
            return 1
        if any(x in entry_lower for x in ["school", "intermediate", "matriculation", "12th", "10th", "hsc", "ssc", "board", "high school"]):
            return 0
        return 1.5 # default intermediate classification

    education_entries = sorted(education_entries, key=get_education_level)
    return education_entries[:10]  # Limit to 10 entries


def extract_experience(text):
    """Extract work experience section from resume."""
    section = extract_section(text, EXPERIENCE_HEADERS)
    if section:
        entries = [line.strip() for line in section.split("\n") if line.strip()]
        return entries[:20]  # Limit to 20 lines
    return []


def extract_summary(text):
    """Extract summary/objective from resume."""
    section = extract_section(text, SUMMARY_HEADERS)
    return section


# ─── LinkedIn Extraction ─────────────────────────────────────────────────────

def extract_linkedin(text):
    """Extract LinkedIn profile URL."""
    pattern = r"(?:https?://)?(?:www\.)?linkedin\.com/in/[a-zA-Z0-9_\-]+"
    match = re.search(pattern, text, re.IGNORECASE)
    return match.group(0) if match else None


# ─── GitHub Extraction ────────────────────────────────────────────────────────

def extract_github(text):
    """Extract GitHub profile URL."""
    pattern = r"(?:https?://)?(?:www\.)?github\.com/[a-zA-Z0-9_\-]+"
    match = re.search(pattern, text, re.IGNORECASE)
    return match.group(0) if match else None


# ─── Main Parser ─────────────────────────────────────────────────────────────

def parse_resume(file_path):
    """
    Parse a resume file and return structured data.

    Args:
        file_path: Path to the resume file (PDF or DOCX)

    Returns:
        Dictionary containing parsed resume data
    """
    # Extract raw text
    raw_text = extract_text(file_path)

    if not raw_text or len(raw_text.strip()) < 10:
        raise ValueError("Could not extract meaningful text from the resume.")

    # Parse individual fields
    result = {
        "name": extract_name(raw_text),
        "email": extract_email(raw_text),
        "phone": extract_phone(raw_text),
        "linkedin": extract_linkedin(raw_text),
        "github": extract_github(raw_text),
        "skills": extract_skills(raw_text),
        "education": extract_education(raw_text),
        "experience": extract_experience(raw_text),
        "summary": extract_summary(raw_text),
        "raw_text": raw_text[:5000],  # First 5000 chars for preview
    }

    return result
