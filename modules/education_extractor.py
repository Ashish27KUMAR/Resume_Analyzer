import re

def extract_education(text):

    education_entries = []

    date_pattern = r'(\d{2}/\d{4}\s*-\s*(\d{2}/\d{4}|Present))'

    current = {}

    for line in text.split("\n"):

        clean = line.strip()

        if re.search(date_pattern,clean):

            current["dates"] = re.search(date_pattern,clean).group()

        elif any(word in clean.lower() for word in ["university","college","school"]):

            current["institution"] = clean

        if len(current)>=2:

            education_entries.append(current)
            current = {}

    return education_entries