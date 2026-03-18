import numpy as np
from sklearn.metrics import (
    roc_auc_score,
    average_precision_score,
    f1_score,
    recall_score,
    confusion_matrix,
    brier_score_loss
)


def compute_classification_metrics(y_true, y_pred, y_proba):
    """
    Computes unified classification metrics for all models.
    """

    auroc = roc_auc_score(y_true, y_proba)
    auprc = average_precision_score(y_true, y_proba)
    f1 = f1_score(y_true, y_pred)
    sensitivity = recall_score(y_true, y_pred)  # same as recall

    tn, fp, fn, tp = confusion_matrix(y_true, y_pred).ravel()
    specificity = tn / (tn + fp)

    brier = brier_score_loss(y_true, y_proba)

    return {
        "auroc": float(auroc),
        "auprc": float(auprc),
        "f1": float(f1),
        "sensitivity": float(sensitivity),
        "specificity": float(specificity),
        "brier_score": float(brier),
    }
