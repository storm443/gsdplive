import os
import joblib
import json

ARTIFACTS_ROOT = "artifacts"

class ModelRegistry:
    ALLOWED_MODELS = [
    "glucotrack",
    "hyperwatch",
    "mammoscan",
    "prostacheck",
    "hemoguard",
    "hepataclear",
    "immunoshield",
    "infectiscan",
    "lupicare",
    "thalguard"
    ]
    def list_models(self):
        return [
            name for name in self.ALLOWED_MODELS
            if os.path.isdir(os.path.join(ARTIFACTS_ROOT, name))
        ]
        

    def load(self, model_name):

        model_path = os.path.join(ARTIFACTS_ROOT, model_name)

        if not os.path.exists(model_path):
            return None, None, None, None

        # Get latest version automatically
        versions = [
            d for d in os.listdir(model_path)
            if d.startswith("v")
        ]

        if not versions:
            return None, None, None, None

        latest_version = sorted(versions)[-1]

        base_path = os.path.join(model_path, latest_version)

        model = joblib.load(os.path.join(base_path, "model.pkl"))

        with open(os.path.join(base_path, "metadata.json")) as f:
            metadata = json.load(f)

        return model, metadata, base_path


registry = ModelRegistry()