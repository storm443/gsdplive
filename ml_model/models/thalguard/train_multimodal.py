import pandas as pd
from feature_store.feature_builder import FeatureStore
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import roc_auc_score
from sklearn.calibration import CalibratedClassifierCV
import joblib

df = pd.read_csv("data/processed/thalguard.csv")

store = FeatureStore(df)
X = store.build_patient_features()

y = df["Diagnosis"]

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

model = RandomForestClassifier(n_estimators=400, random_state=42)
model.fit(X_train, y_train)

calibrated = CalibratedClassifierCV(model, method="sigmoid")
calibrated.fit(X_train, y_train)

probs = calibrated.predict_proba(X_test)[:, 1]
print("AUROC:", roc_auc_score(y_test, probs))

joblib.dump(calibrated, "artifacts/thalguard/model.pkl")