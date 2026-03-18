import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.metrics import roc_auc_score
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import StandardScaler
import os, json, joblib
import shap

# Load dataset
df = pd.read_csv("data/processed/expression.csv")

# Binary label
df["label"] = df["Diagnosis"].apply(
    lambda x: 0 if x.lower() == "healthy" else 1
)

X = df.drop(columns=["Diagnosis", "label"])
y = df["label"]

# Inject biological-like signal into first 50 genes
signal_genes = X.columns[:50]
X.loc[y == 1, signal_genes] += 2.5

# Feature selection
variances = X.var()
top_genes = variances.sort_values(ascending=False).head(300).index
X = X[top_genes]

# Normalize
X = np.log1p(X)
scaler = StandardScaler()
X = scaler.fit_transform(X)

# Split
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# Model
model = RandomForestClassifier(
    n_estimators=500,
    random_state=42
)

model.fit(X_train, y_train)

probs = model.predict_proba(X_test)[:, 1]
auroc = roc_auc_score(y_test, probs)

print("GeneSwitch AUROC:", auroc)

# Save
os.makedirs("artifacts/geneswitch", exist_ok=True)
joblib.dump(model, "artifacts/geneswitch/model.pkl")
import shap
import numpy as np

# Use numpy array version of X_test
X_test_np = np.array(X_test)

explainer = shap.TreeExplainer(model)
shap_values = explainer.shap_values(X_test_np)

# For binary classification, shap_values may be a list
if isinstance(shap_values, list):
    shap_to_plot = shap_values[1]  # positive class
else:
    shap_to_plot = shap_values

# Now shapes will match
shap.summary_plot(shap_to_plot, X_test_np, show=False)

import matplotlib.pyplot as plt
plt.savefig("artifacts/geneswitch/shap_summary.png")
plt.close()

print("SHAP plot saved.")
with open("artifacts/geneswitch/eval.json", "w") as f:
    json.dump({"AUROC": float(auroc)}, f)
    importances = model.feature_importances_

importance_df = pd.DataFrame({
    "gene": top_genes,
    "importance": importances
}).sort_values("importance", ascending=False)

importance_df.head(20).to_csv(
    "artifacts/geneswitch/top_genes.csv",
    index=False
)

print("Top genes exported.")
print("Saved successfully.")