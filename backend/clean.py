import json
import re

input_file = "resumes.jsonl"      # your friend's dataset
output_file = "converted.jsonl"  # new dataset

def extract_tag(text, tag):
    pattern = f"<{tag}>(.*?)</{tag}>"
    match = re.search(pattern, text, re.DOTALL)
    return match.group(1).strip() if match else ""

def format_output(summary, skills, projects, education):
    # Convert skills into bullet points
    skills_list = [s.strip() for s in skills.split(",")]

    skills_formatted = "\n".join([f"- {s}" for s in skills_list])

    formatted = f"""Professional Summary:
{summary}

Skills:
{skills_formatted}

Projects:
- {projects}

Education:
{education}"""

    return formatted

with open(input_file, "r", encoding="utf-8") as infile, \
     open(output_file, "w", encoding="utf-8") as outfile:

    for line in infile:
        data = json.loads(line)

        target = data["target"]

        # Extract fields
        summary = extract_tag(target, "summary")
        skills = extract_tag(target, "skills")
        projects = extract_tag(target, "projects")
        education = extract_tag(target, "education")

        # Convert to new format
        new_target = format_output(summary, skills, projects, education)

        # Optional: improve input prompt (VERY IMPORTANT 🔥)
        new_input = data["input"].replace(
            "Generate ATS resume",
            "Generate a professional ATS-friendly resume with sections: Professional Summary, Skills, Projects, Education"
        )

        new_data = {
            "input": new_input,
            "target": new_target
        }

        outfile.write(json.dumps(new_data, ensure_ascii=False) + "\n")

print("✅ Conversion completed! Saved to", output_file)