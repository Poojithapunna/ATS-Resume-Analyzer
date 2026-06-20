
import re

# =========================
# 🔥 ROLE SKILLS DATASET
# =========================
from skills import role_skills


# =========================
# 🔥 SYNONYMS (VERY IMPORTANT)
# =========================
SYNONYMS = {
    "ml": "machine learning",
    "dl": "deep learning",
    "ai": "artificial intelligence",
    "js": "javascript",
    "react.js": "react",
    "nodejs": "node.js",
    "py": "python",
    "np": "numpy",
    "nlp": "nlp",
}


# =========================
# 🔥 NORMALIZATION
# =========================
def normalize(skill):
    skill = skill.lower().strip()

    # Apply synonyms
    if skill in SYNONYMS:
        skill = SYNONYMS[skill]

    return skill


# =========================
# 🔥 SKILL MATCHING (WEIGHTED)
# =========================
def match_skills(user_skills, role):
    role = role.lower()

    if role not in role_skills:
        return 0, [], [], []

    data = role_skills[role]

    must_have = [normalize(s) for s in data["must_have"]]
    good_to_have = [normalize(s) for s in data["good_to_have"]]

    user_skills = [normalize(s) for s in user_skills]

    matched_must = []
    matched_good = []

    # 🔥 Matching logic (partial + flexible)
    for skill in must_have:
        if any(skill in us or us in skill for us in user_skills):
            matched_must.append(skill)

    for skill in good_to_have:
        if any(skill in us or us in skill for us in user_skills):
            matched_good.append(skill)

    # 🔥 Weighted scoring
    must_score = (len(matched_must) / len(must_have)) * 70 if must_have else 0
    good_score = (len(matched_good) / len(good_to_have)) * 30 if good_to_have else 0

    total_skill_score = int(must_score + good_score)

    missing_must = [s for s in must_have if s not in matched_must]

    return total_skill_score, matched_must, matched_good, missing_must


# =========================
# 🔥 EXPERIENCE SCORING
# =========================
def experience_score(user_exp, role):
    expected_exp = {
        "data scientist": 2,
        "frontend developer": 1,
        "backend developer": 2,
        "machine learning engineer": 3,
        "full stack developer": 2,
    }

    role = role.lower()

    if role not in expected_exp:
        return 20  # default

    required = expected_exp[role]

    if user_exp >= required:
        return 30
    elif user_exp == required - 1:
        return 20
    else:
        return 10


# =========================
# 🔥 SUGGESTIONS ENGINE
# =========================
def generate_suggestions(missing, matched_good, score):
    suggestions = []

    if missing:
        suggestions.append(
            f"Add critical skills like: {', '.join(missing)}"
        )

    if score < 80:
        suggestions.append(
            "Improve your profile by adding projects demonstrating these skills"
        )

    return suggestions


# =========================
# 🔥 MAIN ATS EVALUATOR
# =========================
def ats_evaluator(role, user_skills, experience):
    
    skill_score, matched_must, matched_good, missing = match_skills(user_skills, role)
    exp_score = experience_score(experience, role)

    final_score = min(skill_score + exp_score, 100)

    # 🔥 ADD THIS HERE
    total_must = len(matched_must) + len(missing)

    if total_must > 0:
        match_percent = int((len(matched_must) / total_must) * 100)
    else:
        match_percent = 0

    suggestions = generate_suggestions(missing, matched_good, final_score)

    return {
        "final_score": final_score,
        "skill_score": skill_score,
        "experience_score": exp_score,
        "skill_match_percentage": match_percent,   # 🔥 added
        "matched_must_skills": matched_must,
        # "matched_good_skills": matched_good,
        "missing_skills": missing,
        "suggestions": suggestions
    }