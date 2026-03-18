import os
import json
import joblib
import pandas as pd

class ModelWrapper:

    def __init__(self, model_name: str, base_path: str):
        self.model_name = model_name
        self.base_path = base_path

        self.model = joblib.load(os.path.join(base_path, "model.pkl"))

        with open(os.path.join(base_path, "metadata.json")) as f:
            self.metadata = json.load(f)

        self.feature_names = self.metadata["feature_names"]
        self.target_labels = self.metadata.get("target_labels", ["Negative", "Positive"])

    def predict(self, features: dict):

        df = pd.DataFrame([features])
        df = df.reindex(columns=self.feature_names)

        df = pd.DataFrame(df, columns=self.feature_names)

        prob = self.model.predict_proba(df)[0][1]
        label = self.target_labels[1] if prob >= 0.5 else self.target_labels[0]

        return prob, label

    def explanation_available(self):
        return os.path.exists(os.path.join(self.base_path, "shap_summary.png"))

    def get_explanation_path(self):
        return os.path.join(self.base_path, "shap_summary.png")