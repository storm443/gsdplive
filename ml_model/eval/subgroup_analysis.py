import pandas as pd
from sklearn.metrics import roc_auc_score, f1_score


def compute_subgroup_metrics(df, y_true, y_pred, y_prob, column):

    results = []

    for group in df[column].unique():
        mask = df[column] == group

        if sum(mask) < 5:
            continue

        try:
            auc = roc_auc_score(y_true[mask], y_prob[mask])
        except:
            auc = None

        try:
            f1 = f1_score(y_true[mask], y_pred[mask])
        except:
            f1 = None

        results.append({
            "group": str(group),
            "count": int(sum(mask)),
            "auroc": float(auc) if auc else None,
            "f1": float(f1) if f1 else None
        })

    return results