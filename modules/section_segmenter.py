def segment_sections(text):

    section_keywords = {
        "experience": ["work experience", "experience", "professional experience"],
        "education": ["education", "academic background"],
        "projects": ["projects"],
        "skills": ["skills", "technical skills"],
        "certifications": ["certifications", "licenses"]
    }

    sections = {key: "" for key in section_keywords}

    current_section = None

    lines = text.split("\n")

    for line in lines:

        clean = line.strip().lower()

        for section, keywords in section_keywords.items():

            if any(keyword in clean for keyword in keywords):
                current_section = section
                break

        if current_section:
            sections[current_section] += line + "\n"

    return sections