import re

def extract_contact_info(text):

    email_pattern = r'[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+'
    phone_pattern = r'(\+?\d[\d\-\s]{8,15}\d)'
    linkedin_pattern = r'(https?://)?(www\.)?linkedin\.com/in/[a-zA-Z0-9-_/]+'
    github_pattern = r'(https?://)?(www\.)?github\.com/[a-zA-Z0-9-_/]+'

    email = re.search(email_pattern, text)
    phone = re.search(phone_pattern, text)
    linkedin = re.search(linkedin_pattern, text)
    github = re.search(github_pattern, text)

    phone_number = None

    if phone:
        digits = re.sub(r'\D', '', phone.group())
        if len(digits) == 10:
            phone_number = "+91" + digits
        else:
            phone_number = "+" + digits

    return {
        "email": email.group() if email else None,
        "phone": phone_number,
        "linkedin": linkedin.group() if linkedin else None,
        "github": github.group() if github else None
    }