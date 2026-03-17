import spacy

nlp = spacy.load("en_core_web_sm")

def extract_name(text):

    lines = text.split("\n")

    for line in lines[:7]:

        clean = line.replace("•", "").strip()

        if (
            2 <= len(clean.split()) <= 4
            and not any(char.isdigit() for char in clean)
            and "@" not in clean
        ):
            return clean

    doc = nlp(text[:500])

    for ent in doc.ents:
        if ent.label_ == "PERSON":
            return ent.text

    return None