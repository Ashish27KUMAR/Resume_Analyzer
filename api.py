from fastapi import FastAPI, UploadFile, File
from fastapi.responses import RedirectResponse, FileResponse
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
from parser import ResumeParser
import os

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

parser = ResumeParser()

parser = ResumeParser()


# -------------------------------
# METRIC FUNCTION
# -------------------------------

def calculate_resume_metrics(parsed):

    total_fields = 7

    fields = [
        parsed["contact_info"].get("name"),
        parsed["contact_info"].get("email"),
        parsed["contact_info"].get("phone"),
        parsed.get("education"),
        parsed.get("experience"),
        parsed.get("projects"),
        parsed.get("skills")
    ]

    # True positives = extracted fields
    tp = sum(1 for f in fields if f)

    # False negatives = missing fields
    fn = total_fields - tp

    # False positives (approx)
    fp = 0

    # Metrics
    accuracy = tp / total_fields if total_fields else 0
    precision = tp / (tp + fp) if (tp + fp) else 0
    recall = tp / (tp + fn) if (tp + fn) else 0
    f1_score = (2 * precision * recall / (precision + recall)) if (precision + recall) else 0

    return {
        "TP": tp,
        "FP": fp,
        "FN": fn,
        "accuracy": round(accuracy,3),
        "precision": round(precision,3),
        "recall": round(recall,3),
        "f1_score": round(f1_score,3)
    }


# -------------------------------
# HOME ROUTE
# -------------------------------

@app.get("/api/docs")
def docs_redirect():
    return RedirectResponse(url="/docs")


# -------------------------------
# PARSE RESUME
# -------------------------------

@app.post("/parse")
async def parse_resume(file: UploadFile = File(...)):

    temp_file = file.filename

    # save uploaded file
    with open(temp_file, "wb") as f:
        f.write(await file.read())

    # parse resume
    data = parser.parse_file(temp_file)

    # calculate metrics
    metrics = calculate_resume_metrics(data)

    # add metrics to response
    data["evaluation_metrics"] = metrics

    # delete temp file
    os.remove(temp_file)

    return data

# -------------------------------
# SPA ROUTING (MUST BE AT BOTTOM)
# -------------------------------

if os.path.exists("frontend/dist"):
    app.mount("/assets", StaticFiles(directory="frontend/dist/assets"), name="assets")

@app.get("/{full_path:path}")
async def serve_spa(full_path: str):
    dist_index = "frontend/dist/index.html"
    if os.path.exists(dist_index):
        return FileResponse(dist_index)
    return {"message": "Frontend not built yet. Please run 'npm run build' inside the frontend directory."}