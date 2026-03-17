import re

def extract_projects(text):

    projects = []

    lines = [line.strip() for line in text.split("\n") if line.strip()]

    date_pattern = r'\d{2}/\d{4}\s*-\s*\d{2}/\d{4}'

    i = 0

    while i < len(lines):

        line = lines[i]

        if i+1 < len(lines) and re.search(date_pattern, lines[i+1]):

            project = {}

            project["project_name"] = line
            project["dates"] = lines[i+1]

            description = []

            j = i + 2

            while j < len(lines):

                if j+1 < len(lines) and re.search(date_pattern, lines[j+1]):
                    break

                description.append(lines[j])

                j += 1

            project["description"] = " ".join(description)

            projects.append(project)

            i = j

        else:
            i += 1

    return projects