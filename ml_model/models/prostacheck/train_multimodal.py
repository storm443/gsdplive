import pandas as pd
from feature_store.feature_builder import FeatureStore
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import roc_auc_score
from sklearn.calibration import CalibratedClassifierCV
import joblib

df = pd.read_csv("data/processed/prostacheck.csv")

y = df["diagnosis_result"]

X = df.drop(columns=["diagnosis_result"])

model = RandomForestClassifier(n_estimators=400, random_state=42)
model.fit(X, y)

calibrated = CalibratedClassifierCV(model, method="sigmoid")
calibrated.fit(X, y)

joblib.dump(calibrated, "artifacts/prostacheck/model.pkl")