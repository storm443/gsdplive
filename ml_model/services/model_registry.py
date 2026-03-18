import os
import json

ARTIFACTS_DIR = "artifacts"

registry = {}

for model_name in os.listdir(ARTIFACTS_DIR):
    path = os.path.join(ARTIFACTS_DIR, model_name)
    metadata_path = os.path.join(path, "metadata.json")

    if os.path.exists(metadata_path):
        with open(metadata_path) as f:
            metadata = json.load(f)

        registry[model_name] = {
            "slug": model_name,
            "display_name": {
                "glucotrack": "Diabetes Risk",
                "prostacheck": "Prostate Cancer Risk",
                "hemoguard": "Anemia Risk",
                "hepataclear": "Hepatitis Risk",
                "mammoscan": "Breast Cancer Risk",
                "thalguard": "Thalassemia Screening",
                "hyperwatch": "Heart Disease Risk",
                "immunoshield": "HIV Progression Risk",
                "infectiscan": "Sepsis Risk",
                "lupicare": "SLE Risk"
            }.get(model_name, model_name),
            "metadata": metadata
        }


def list_models():
    return list(registry.keys())


def get_model_path(model_name: str):
    base_path = os.path.join("artifacts", model_name)

    if not os.path.exists(base_path):
        raise ValueError("Model not found")

    return base_path