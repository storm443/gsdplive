import pandas as pd
import joblib
import json
import os

from sklearn.ensemble import RandomForestClassifier
from sklearn.calibration import CalibratedClassifierCV

df = pd.read_csv("data/processed/hepataclear.csv")

# Target
y = df["Category"]

# Drop target + id
X = df.drop(columns=["Category", "id"])

model = RandomForestClassifier(n_estimators=400, random_state=42)
model.fit(X, y)

calibrated = CalibratedClassifierCV(model, method="sigmoid")
calibrated.fit(X, y)

os.makedirs("artifacts/hepataclear", exist_ok=True)

joblib.dump(calibrated, "artifacts/hepataclear/model.pkl")

metadata = {
    "model_name": "hepataclear",
    "version": "v1",
    "task_type": "binary_classification",
    "feature_names": list(X.columns),
    "target_labels": ["No Hepatitis", "Hepatitis"]
}

with open("artifacts/hepataclear/metadata.json", "w") as f:
    json.dump(metadata, f, indent=2)

print("Hepataclear retrained successfully")