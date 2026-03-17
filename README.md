# Resume Analyzer

An automated **Resume Analyzer** built using **Python, FastAPI, and NLP techniques** that parses resumes in **PDF or DOCX format** and extracts structured information such as:

* Contact Information
* Education
* Work Experience
* Projects
* Skills

The system converts **unstructured resume text into structured JSON data** and evaluates extraction performance using **Accuracy, Precision, Recall, and F1-Score metrics**.

---

# Features

- Resume parsing from **PDF and DOCX**
- Extracts **Contact Details, Education, Experience, Projects, and Skills**
- Uses a **custom skill ontology** for skill detection
- Provides **evaluation metrics (Precision, Recall, and F1 Score)**
- API-based architecture using **FastAPI**
- Clean and modular **NLP pipeline**

---

# Project Architecture

```
Resume Upload
      │
      ▼
Text Extraction
      │
      ▼
Text Cleaning
      │
      ▼
Section Segmentation
      │
      ▼
Information Extraction
      │
      ▼
Structured JSON Output
```

---

# Project Structure

```
RESUME_ANALYZER
│
├── modules
│   ├── contact_extractor.py
│   ├── education_extractor.py
│   ├── experience_extractor.py
│   ├── file_reader.py
│   ├── name_extractor.py
│   ├── project_extractor.py
│   ├── section_segmenter.py
│   ├── skill_extractor.py
│   └── text_cleaner.py
│
├── api.py
├── parser.py
├── metrics.py
├── skill_ontology.json
├── requirements.txt
└── .gitignore
```

---

# Screenshots

## Resume Upload

<img width="1839" height="891" alt="image" src="https://github.com/user-attachments/assets/521fd9f5-0acc-43be-8d0d-66642c5289c0" />


## Resume Analyzed Section wise

<img width="2994" height="5090" alt="127 0 0 1_8000_docs (2)" src="https://github.com/user-attachments/assets/eb003e8b-ce72-48bb-af7f-424d208cbdf6" />



## Parsed Resume Output

<img width="2994" height="5090" alt="127 0 0 1_8000_docs (1)" src="https://github.com/user-attachments/assets/01a8772e-6e8e-4c08-9056-8f76dab6b602" />


---

# How to Run the Project

### 1️⃣ Clone Repository

```
git clone https://github.com/Ashish27KUMAR/Resume_Analyzer.git
```

### 2️⃣ Install Dependencies

```
pip install -r requirements.txt
```

### 3️⃣ Run FastAPI Server

```
python -m uvicorn api:app --reload
```

### 4️⃣ Open API Docs

```
http://127.0.0.1:8000/docs
```

Upload a resume and view the extracted JSON output.

---

# Technologies Used

* Python
* FastAPI
* spaCy
* pdfminer.six
* python-docx
* Regular Expressions
* JSON

---

# Evaluation Metrics

The system evaluates extraction performance using:

* Accuracy
* Precision
* Recall
* F1 Score
* True Positives (TP)
* False Positives (FP)
* False Negatives (FN)

---

# Future Improvements

* Resume ATS scoring system
* Job description matching
* Machine learning based skill extraction
* Web interface for resume upload
* Support for additional document formats

---
