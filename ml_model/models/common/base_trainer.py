import os
import json
import numpy as np
import matplotlib.pyplot as plt
import joblib
import logging

from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.model_selection import StratifiedKFold
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import (
    roc_auc_score,
    average_precision_score,
    f1_score,
    brier_score_loss,
    confusion_matrix,
)
from sklearn.utils import shuffle

import mlflow
import mlflow.sklearn

from models.common.dataset_registry import load_and_validate
from eval.subgroup_analysis import compute_subgroup_metrics


# =========================================================
# Logging Setup
# =========================================================
os.makedirs("logs", exist_ok=True)

logging.basicConfig(
    filename="logs/train.log",
    level=logging.INFO,
    format="%(asctime)s - %(message)s"
)


# =========================================================
# Metrics
# =========================================================
def compute_metrics(y_true, y_pred, y_prob):

    labels = np.unique(y_true)

    if len(labels) == 2:
        tn, fp, fn, tp = confusion_matrix(y_true, y_pred).ravel()

        return {
            "auroc": roc_auc_score(y_true, y_prob),
            "auprc": average_precision_score(y_true, y_prob),
            "f1": f1_score(y_true, y_pred),
            "sensitivity": tp / (tp + fn) if (tp + fn) > 0 else 0.0,
            "specificity": tn / (tn + fp) if (tn + fp) > 0 else 0.0,
            "brier_score": brier_score_loss(y_true, y_prob),
        }

    else:
        return {
            "auroc": roc_auc_score(y_true, y_prob, multi_class="ovr"),
            "auprc": 0.0,
            "f1": f1_score(y_true, y_pred, average="macro"),
            "sensitivity": 0.0,
            "specificity": 0.0,
            "brier_score": np.mean((y_true - y_pred) ** 2),
        }


# =========================================================
# Save Artifacts
# =========================================================
def save_artifacts(artifact_dir, y_true, y_pred, y_prob, metrics, bias_report):

    plots_path = os.path.join(artifact_dir, "plots")
    os.makedirs(plots_path, exist_ok=True)

    # Save metrics
    metrics = {k: float(v) for k, v in metrics.items()}
    with open(os.path.join(artifact_dir, "eval.json"), "w") as f:
        json.dump(metrics, f, indent=4)

    # Save bias report
    with open(os.path.join(artifact_dir, "bias_report.json"), "w") as f:
        json.dump(bias_report, f, indent=4)

    # Save confusion matrix
    cm = confusion_matrix(y_true, y_pred)
    plt.figure()
    plt.imshow(cm, cmap="Blues")
    plt.title("Confusion Matrix")
    plt.colorbar()
    plt.savefig(os.path.join(plots_path, "confusion_matrix.png"))
    plt.close()


# =========================================================
# Main Training Function
# =========================================================
def train_and_eval(cfg):

    model_name = cfg["model_name"]

    # Load dataset
    df, manifest, fingerprint = load_and_validate(
        cfg["data"]["path"],
        cfg["data"]["manifest"]
    )

    target_col = manifest["target"]["column"]

    X = df.drop(columns=[target_col])
    y = df[target_col]

    skf = StratifiedKFold(
        n_splits=5,
        shuffle=True,
        random_state=cfg["seed"]
    )

    all_y, all_preds, all_probs = [], [], []

    with mlflow.start_run():

        for train_idx, test_idx in skf.split(X, y):

            X_train, X_test = X.iloc[train_idx], X.iloc[test_idx]
            y_train, y_test = y.iloc[train_idx], y.iloc[test_idx]

            model = Pipeline([
                ("scaler", StandardScaler()),
                ("clf", LogisticRegression(max_iter=3000))
            ])

            model.fit(X_train, y_train)

            preds = model.predict(X_test)
            probs = model.predict_proba(X_test)[:, 1]

            all_y.extend(y_test)
            all_preds.extend(preds)
            all_probs.extend(probs)

        all_y = np.array(all_y)
        all_preds = np.array(all_preds)
        all_probs = np.array(all_probs)

        # =====================================================
        # Auto Versioning
        # =====================================================
        model_root = f"artifacts/{model_name}"
        os.makedirs(model_root, exist_ok=True)

        existing_versions = [
            d for d in os.listdir(model_root)
            if d.startswith("v")
        ]

        if existing_versions:
            latest_version = sorted(existing_versions)[-1]
            version_number = int(latest_version.replace("v", "")) + 1
        else:
            version_number = 1

        new_version = f"v{version_number}"
        artifact_dir = os.path.join(model_root, new_version)

        os.makedirs(artifact_dir, exist_ok=True)

        print("Saving model to version:", new_version)

        # =====================================================
        # Save Model
        # =====================================================
        joblib.dump(model, os.path.join(artifact_dir, "model.pkl"))

        # Save feature means (for drift detection)
        feature_means = X.mean().to_dict()
        with open(os.path.join(artifact_dir, "feature_means.json"), "w") as f:
            json.dump(feature_means, f)

        # =====================================================
        # Compute Metrics
        # =====================================================
        metrics = compute_metrics(all_y, all_preds, all_probs)

        # Bias Analysis
        bias_report = {}

        demographic_columns = [
            col for col in X.columns
            if col.lower() in ["sex", "gender", "race", "ethnicity", "age_band"]
        ]

        for col in demographic_columns:
            bias_report[col] = compute_subgroup_metrics(
                df=X,
                y_true=all_y,
                y_pred=all_preds,
                y_prob=all_probs,
                column=col
            )

        if not bias_report:
            bias_report["note"] = (
                "No protected demographic attributes present in dataset. "
                "Bias evaluation limited to available features."
            )

        # =====================================================
        # Save Artifacts
        # =====================================================
        save_artifacts(
            artifact_dir,
            all_y,
            all_preds,
            all_probs,
            metrics,
            bias_report
        )

        # =====================================================
        # MLflow Logging
        # =====================================================
        for k, v in metrics.items():
            mlflow.log_metric(k, float(v))

        mlflow.sklearn.log_model(model, "model")

    print("\nFinal Metrics:", metrics)
    return model, metrics