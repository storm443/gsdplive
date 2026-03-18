import os
import json
import matplotlib.pyplot as plt
import seaborn as sns
from sklearn.metrics import confusion_matrix, ConfusionMatrixDisplay
from sklearn.calibration import calibration_curve

from eval.metrics import compute_classification_metrics


def evaluate_model(model, X_test, y_test, model_name):
    """
    Runs evaluation and saves artifacts.
    """

    # Create artifact folders
    base_dir = os.path.join("artifacts", model_name)
    plots_dir = os.path.join(base_dir, "plots")
    os.makedirs(plots_dir, exist_ok=True)

    # Predictions
    y_pred = model.predict(X_test)
    y_proba = model.predict_proba(X_test)[:, 1]

    # Metrics
    metrics = compute_classification_metrics(y_test, y_pred, y_proba)

    # Save eval.json
    eval_path = os.path.join(base_dir, "eval.json")
    with open(eval_path, "w") as f:
        json.dump(metrics, f, indent=4)

    # Confusion Matrix Plot
    cm = confusion_matrix(y_test, y_pred)
    disp = ConfusionMatrixDisplay(confusion_matrix=cm)
    disp.plot()
    plt.title(f"{model_name} Confusion Matrix")
    plt.savefig(os.path.join(plots_dir, "confusion_matrix.png"))
    plt.close()

    # Calibration Plot
    prob_true, prob_pred = calibration_curve(y_test, y_proba, n_bins=10)

    plt.plot(prob_pred, prob_true, marker="o")
    plt.plot([0, 1], [0, 1], linestyle="--")
    plt.title(f"{model_name} Calibration Curve")
    plt.xlabel("Predicted Probability")
    plt.ylabel("True Probability")
    plt.savefig(os.path.join(plots_dir, "calibration_curve.png"))
    plt.close()

    return metrics
