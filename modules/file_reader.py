from pdfminer.high_level import extract_text
import docx

def read_pdf(file_path):
    return extract_text(file_path)

def read_docx(file_path):
    doc = docx.Document(file_path)
    return "\n".join([para.text for para in doc.paragraphs])

def read_file(file_path):

    if file_path.lower().endswith(".pdf"):
        return read_pdf(file_path)

    elif file_path.lower().endswith(".docx"):
        return read_docx(file_path)

    else:
        raise ValueError("Unsupported file format")