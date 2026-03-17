import re

def extract_experience(text):

    experiences = []

    lines = [line.strip() for line in text.split("\n") if line.strip()]

    i = 0

    while i < len(lines):

        line = lines[i]

        # skip headings
        if line.lower() in ["work experience","experience","professional experience"]:
            i += 1
            continue

        exp = {}

        # company name
        exp["company"] = line

        # next line job title
        if i + 1 < len(lines):
            job_line = lines[i+1]

            if "•" in job_line:
                exp["job_title"] = job_line.replace("•","").strip()
            else:
                exp["job_title"] = job_line

        # optional description
        description = []

        j = i + 2

        while j < len(lines):

            next_line = lines[j]

            # stop if new company detected
            if next_line[0].isupper() and len(next_line.split()) <= 4:
                break

            description.append(next_line)

            j += 1

        if description:
            exp["description"] = " ".join(description)

        experiences.append(exp)

        i = j

    return experiences