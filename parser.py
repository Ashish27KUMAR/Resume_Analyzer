import json

from modules.file_reader import read_file
from modules.text_cleaner import clean_text
from modules.name_extractor import extract_name
from modules.contact_extractor import extract_contact_info
from modules.section_segmenter import segment_sections
from modules.experience_extractor import extract_experience
from modules.education_extractor import extract_education
from modules.skill_extractor import extract_skills
from modules.project_extractor import extract_projects   # NEW


class ResumeParser:

    def __init__(self, skill_file="skill_ontology.json"):

        # load skill ontology
        with open(skill_file, "r") as f:
            skill_data = json.load(f)

        self.skills_list = skill_data["technical_skills"]

    def parse_file(self, file_path):

        # -----------------------------
        # READ FILE
        # -----------------------------
        raw_text = read_file(file_path)

        # -----------------------------
        # CLEAN TEXT
        # -----------------------------
        cleaned_text = clean_text(raw_text)

        # -----------------------------
        # BASIC INFO EXTRACTION
        # -----------------------------
        name = extract_name(cleaned_text)

        contact = extract_contact_info(cleaned_text)

        # -----------------------------
        # SECTION SEGMENTATION
        # -----------------------------
        sections = segment_sections(cleaned_text)

        # -----------------------------
        # EXPERIENCE EXTRACTION
        # -----------------------------
        experience_text = sections.get("experience", "")

        experience = extract_experience(experience_text) if experience_text else []

        # -----------------------------
        # EDUCATION EXTRACTION
        # -----------------------------
        education_text = sections.get("education", "")

        education = extract_education(education_text) if education_text else []

        # -----------------------------
        # PROJECT EXTRACTION (NEW)
        # -----------------------------
        project_text = sections.get("projects", "")

        projects = extract_projects(project_text) if project_text else []

        # -----------------------------
        # SKILLS EXTRACTION
        # -----------------------------
        skills_section = sections.get("skills", "")

        if skills_section:
            skills = extract_skills(skills_section, self.skills_list)
        else:
            skills = extract_skills(cleaned_text, self.skills_list)

        # -----------------------------
        # FINAL STRUCTURED OUTPUT
        # -----------------------------
        result = {

            "contact_info": {

                "name": name,
                "email": contact["email"],
                "phone": contact["phone"],
                "linkedin": contact["linkedin"],
                "github": contact["github"]

            },

            "education": education,

            "experience": experience,

            "projects": projects,

            "skills": skills
        }

        return result