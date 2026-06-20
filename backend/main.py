from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from model import ats_evaluator
import pdfplumber
import re
from skills import role_skills
from ollama import chat
from database import users_collection, history_collection
from pydantic import BaseModel
from datetime import datetime


app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class User(BaseModel):
    name: str
    email: str
    password: str

class LoginUser(BaseModel):
    email: str
    password: str
# =========================
# PDF TEXT + PAGE COUNT
# =========================
def extract_text_and_pages(file):
    raw_text = ""
    with pdfplumber.open(file.file) as pdf:
        pages = len(pdf.pages)
        for page in pdf.pages:
            raw_text += (page.extract_text() or "") + "\n"

    # cleaned text (for NLP tasks)
    clean_text = re.sub(r'[^a-zA-Z0-9\s]', ' ', raw_text)
    clean_text = re.sub(r'\s+', ' ', clean_text)

    return raw_text.lower(), clean_text.lower(), pages


# =========================
# EXPERIENCE EXTRACTION
# =========================
def extract_experience(text):
    matches = re.findall(r'(\d+)\s*(\+)?\s*(years|yrs)', text)
    if matches:
        return max(int(m[0]) for m in matches)
    return 0


# =========================
# SECTION DETECTION (FIXED)
# =========================
def detect_sections(raw_text):
    sections = {
        "education": False,
        "experience": False,
        "projects": False,
        "skills": False,
    }

    lines = raw_text.split("\n")

    for line in lines:
        line = line.strip().lower()

        # only check short lines (likely headings)
        if 0 < len(line) < 50:

            if "education" in line:
                sections["education"] = True

            elif any(x in line for x in ["experience", "employment"]):
                sections["experience"] = True

            elif "project" in line:
                sections["projects"] = True

            elif "skill" in line:
                sections["skills"] = True

            # OPTIONAL: treat achievements as experience
            elif "achievement" in line:
                sections["experience"] = True

    return sections


# =========================
# SKILL EXTRACTION
# =========================
def extract_skills(text):
    found = []

    for role in role_skills:
        for skill in role_skills[role]["must_have"] + role_skills[role]["good_to_have"]:
            skill = skill.lower()

            if " " in skill:
                if re.search(r'\b' + re.escape(skill) + r'\b', text):
                    found.append(skill)
            else:
                if skill in text.split():
                    found.append(skill)

    return list(set(found))


# =========================
# KEYWORD SCORE
# =========================
ACTION_WORDS = [
    "developed", "built", "designed", "implemented",
    "improved", "optimized", "created", "engineered"
]

def keyword_score(text):
    count = sum(1 for word in ACTION_WORDS if word in text)

    if count >= 5:
        return 20
    elif count >= 2:
        return 10
    else:
        return 5


# =========================
# LENGTH SCORE
# =========================
def length_score(words, pages, experience):

    if experience == 0:
        if pages == 1 and 300 <= words <= 700:
            return 15
        elif pages > 1:
            return 8
        else:
            return 10

    else:
        if 1 <= pages <= 2 and 400 <= words <= 1200:
            return 15
        elif pages > 2:
            return 10
        else:
            return 8


# =========================
# SECTION SCORE
# =========================
def section_score(sections):
    total = len(sections)
    present = sum(1 for v in sections.values() if v)

    percent = int((present / total) * 100)
    missing = [k for k, v in sections.items() if not v]

    return percent, missing

def generate_ai_suggestions(
    role,
    score,
    missing_skills,
    missing_sections
):
    prompt = f"""
You are an ATS resume expert.

Role: {role}

ATS Score: {score}

Missing Skills:
{', '.join(missing_skills)}

Missing Sections:
{', '.join(missing_sections)}

Generate:

1. Top 5 resume improvements
2. Important keywords to add
3. Project improvements
4. Skills that should be highlighted

Keep the response concise and professional.
"""

    response = chat(
        model="qwen2.5:1.5b",
        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ]
    )

    return response["message"]["content"]
# =========================
# MAIN API
# =========================
@app.post("/signup")
async def signup(user: User):

    existing = users_collection.find_one(
        {"email": user.email}
    )

    if existing:
        return {
            "success": False,
            "message": "Email already exists"
        }

    users_collection.insert_one({
        "name": user.name,
        "email": user.email,
        "password": user.password
    })

    return {
        "success": True,
        "message": "Signup successful"
    }

@app.post("/login")
async def login(user: LoginUser):

    existing_user = users_collection.find_one({
        "email": user.email,
        "password": user.password
    })

    if not existing_user:
        return {
            "success": False,
            "message": "Invalid email or password"
        }

    return {
        "success": True,
        "message": "Login successful",
        "userId": str(existing_user["_id"]),
        "name": existing_user["name"]
    }

@app.post("/upload-resume")
async def upload_resume(
    file: UploadFile = File(...),
    role: str = Form(...),
    userId: str = Form(...)
):
    print("USER ID:", userId)
    raw_text, text, pages = extract_text_and_pages(file)

    words = len(text.split())
    experience = extract_experience(text)

    skills = extract_skills(text)
    base_result = ats_evaluator(role, skills, experience)

    # 🔥 FIXED: use RAW text
    sections = detect_sections(raw_text)
    section_percent, missing_sections = section_score(sections)

    key_score = keyword_score(text)
    len_score = length_score(words, pages, experience)

    # =========================
    # FINAL ATS SCORE
    # =========================
    final_score = min(
        base_result["skill_score"] * 0.6 +
        section_percent * 0.15 +
        key_score * 0.15 +
        len_score * 0.10,
        100
    )
    # =========================
    # SUGGESTIONS (CLEANED)
    # =========================
    extra_suggestions = []

    # section suggestions (no duplication)
    for sec in missing_sections:
        extra_suggestions.append(f"Add {sec} section")

    if key_score < 10:
        extra_suggestions.append(
            "Use strong action verbs like developed, built, optimized"
        )

    if experience == 0 and pages > 1:
        extra_suggestions.append(
            "Keep your resume to one page as a fresher"
        )

    if experience > 0 and pages < 2:
        extra_suggestions.append(
            "Consider adding more experience details"
        )

    suggestions = list(set(base_result["suggestions"] + extra_suggestions))
    ai_suggestions = generate_ai_suggestions(
    role,
    int(final_score),
    base_result["missing_skills"],
    missing_sections
)
    history_collection.insert_one({

        "userId": userId,

        "role": role,

        "finalScore": int(final_score),

        "skillMatchPercentage":
            base_result["skill_match_percentage"],

        "missingSkills":
            base_result["missing_skills"],

        "missingSections":
            missing_sections,

        "suggestions":
            suggestions,

        "aiSuggestions":
            ai_suggestions,
            
        "createdAt": datetime.now(),
    })
    # =========================
    # RESPONSE
    # =========================
    return {
    "final_score": int(final_score),
    "skill_match_percentage": base_result["skill_match_percentage"],
    "missing_skills": base_result["missing_skills"],
    "missing_sections": missing_sections,
    "section_score": section_percent,
    "section_details": sections,
    "keyword_score": key_score,
    "experience_detected": experience,
    "length_score": len_score,
    "word_count": words,
    "pages": pages,

    "suggestions": suggestions,

    "ai_suggestions": ai_suggestions

}

@app.get("/history/{user_id}")
async def get_history(user_id: str):

    history = list(
        history_collection.find(
        {"userId": user_id},
        {"_id": 0}
    ).sort("createdAt", -1)
)

    return history

  