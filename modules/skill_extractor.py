import re

def extract_skills(text, skills_list):

    found = []

    text = text.lower()

    # clean special characters
    text = re.sub(r"[()•]", " ", text)

    for skill in skills_list:

        skill_lower = skill.lower()

        pattern = r"\b" + re.escape(skill_lower) + r"\b"

        if re.search(pattern, text):
            found.append(skill_lower)

    return list(set(found))