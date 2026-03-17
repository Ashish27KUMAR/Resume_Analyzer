def calculate_resume_metrics(parsed):

    total_fields = 7
    correct = 0

    fields = [
        parsed["contact_info"]["name"],
        parsed["contact_info"]["email"],
        parsed["contact_info"]["phone"],
        parsed["education"],
        parsed["experience"],
        parsed["projects"],
        parsed["skills"]
    ]

    # True Positive = extracted fields
    tp = sum(1 for f in fields if f)

    # False Negative = missing fields
    fn = total_fields - tp

    # False Positive (approx assumption)
    fp = 0

    # accuracy
    accuracy = tp / total_fields if total_fields else 0

    # precision
    precision = tp / (tp + fp) if (tp + fp) else 0

    # recall
    recall = tp / (tp + fn) if (tp + fn) else 0

    # f1 score
    f1 = (2 * precision * recall / (precision + recall)) if (precision + recall) else 0

    return {
        "TP": tp,
        "FP": fp,
        "FN": fn,
        "accuracy": round(accuracy,3),
        "precision": round(precision,3),
        "recall": round(recall,3),
        "f1_score": round(f1,3)
    }