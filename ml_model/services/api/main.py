from fastapi import FastAPI, Depends, HTTPException
from fastapi.responses import FileResponse
from pydantic import BaseModel
import os
import pandas as pd
import datetime
import logging
from fastapi.responses import PlainTextResponse
from utils.recommendation_engine import generate_recommendation
from .auth import verify_api_key
from services.api.model_loader import registry
import json
import os
from dotenv import load_dotenv
from fastapi.middleware.cors import CORSMiddleware
load_dotenv() 
app = FastAPI(title="GSDP Unified API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


API_KEY = os.getenv("API_KEY")
ENV = os.getenv("ENV", "development")
os.makedirs("logs", exist_ok=True)

logging.basicConfig(
    filename="logs/api.log",
    level=logging.INFO,
    format="%(asctime)s - %(message)s"
)

# App

app = FastAPI(title="GSDP Unified API")

# ---------------------------------------------------
# Schemas
# ---------------------------------------------------

from typing import Optional, Dict

class PredictionRequest(BaseModel):
    patient_id: Optional[str] = None
    model: str
    inputs: Dict
    metadata: Optional[Dict] = None

@app.post("/prediction")
def predict(request: PredictionRequest,
            _: str = Depends(verify_api_key)):

    model_name = request.model
    features = request.inputs

    model, metadata, base_path = registry.load(model_name)

    if model is None or metadata is None:
        raise HTTPException(status_code=404, detail="Model not found")

    feature_order = metadata["feature_names"]

    input_df = pd.DataFrame([features])

    missing = set(feature_order) - set(input_df.columns)
    if missing:
        raise HTTPException(
            status_code=400,
            detail=f"Missing fields: {missing}"
        )

    input_df = input_df[feature_order]

    # Apply preprocessing if exists
    preprocessing = metadata.get("preprocessing")
    if preprocessing:
        input_df = preprocessing.transform(input_df)

    probs = model.predict_proba(input_df)[0]
    risk_score = float(probs[1])
    

    thresholds = metadata.get("risk_thresholds", {})
    moderate = thresholds.get("moderate", 0.45)
    high = thresholds.get("high", 0.75)

    if risk_score >= high:
        risk_level = "high"
    elif risk_score >= moderate:
        risk_level = "moderate"
    else:
        risk_level = "low"

    return {
        "model": model_name,
        "version": metadata.get("version", "v1"),
        "prediction": {
            "risk_score": risk_score,
            "risk_level": risk_level
        },
        "confidence": risk_score,
        "metadata": {
            "pipeline_status": "validated",
            "timestamp": datetime.datetime.utcnow().isoformat()
        }
    }


PATIENT_STORE = {
    "1": {    "Pregnancies": 2,
    "Glucose": 145,
    "BloodPressure": 70,
    "SkinThickness": 20,
    "Insulin": 80,
    "BMI": 32.5,
    "DiabetesPedigreeFunction": 0.5,
    "Age": 45},
    "2": {    "Pregnancies": 0,
    "Glucose": 105,
    "BloodPressure": 90,
    "SkinThickness": 10,
    "Insulin": 30,
    "BMI": 24.5,
    "DiabetesPedigreeFunction": 0.5,
    "Age": 20}
}
@app.post("/predict/patient/{model_name}/{patient_id}")
def predict_patient(model_name: str,
                    patient_id: str,
                    _: str = Depends(verify_api_key)):

    if patient_id not in PATIENT_STORE:
        raise HTTPException(status_code=404, detail="Patient not found")

    return predict(
        model_name,
        PredictionRequest(features=PATIENT_STORE[patient_id]),
        _
    )

@app.get("/models")
def list_models():
    return [
        {
            "model": m["model"],
            "version": m["version"],
        }
        for m in registry
    ]


@app.get("/health")
def health():
    return {
        "status": "healthy",
        "models_loaded": registry.list_models(),
        "timestamp": datetime.datetime.utcnow().isoformat()
    }


# ---------------------------------------------------
# Model Info (Model Card)
# ---------------------------------------------------


@app.get("/model-info/{model_name}")
def model_info(model_name: str):

    model_card_path = f"docs/model_cards/{model_name}.md"

    if not os.path.exists(model_card_path):
        raise HTTPException(status_code=404, detail="Model card not found")

    with open(model_card_path, "r", encoding="utf-8") as f:
        content = f.read()

    return PlainTextResponse(content)

# ---------------------------------------------------
# Models List
# ---------------------------------------------------

@app.get("/models")
def get_models(_: str = Depends(verify_api_key)):

    model_names = registry.list_models()

    return {
        "available_models": [
            {"slug": name, "display_name": name}
            for name in model_names
        ]
    }


# ---------------------------------------------------
# Explain
# ---------------------------------------------------

@app.get("/explain/{model_name}")
def explain(model_name: str):

    model, metadata, base_path = registry.load(model_name)

    if metadata is None:
        raise HTTPException(status_code=404, detail="Model not found")

    version = metadata.get("version", "v1")
    path = f"artifacts/{model_name}/{version}/feature_importance.png"

    if not os.path.exists(path):
        raise HTTPException(status_code=404, detail="Explanation not available")

    return FileResponse(path)


# ---------------------------------------------------
# Schema
# ---------------------------------------------------
@app.get("/schema/{model_name}")
def get_schema(model_name: str,
               _: str = Depends(verify_api_key)):

    model, metadata, _ = registry.load(model_name)

    if metadata is None:
        raise HTTPException(status_code=404, detail="Model not found")

    return {
        "feature_names": metadata["feature_names"],
        "feature_types": metadata.get("feature_types", {}),
        "categorical_values": metadata.get("categorical_values", {}),
        "encoders": metadata.get("encoders", {})
    }