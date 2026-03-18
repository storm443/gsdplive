
import pandas as pd

def build_patient_features(patient_id, df, time_window=None):

    # Filter patient
    patient_df = df[df["patient_id"] == patient_id] if "patient_id" in df.columns else df

    # Temporal aggregation (if time exists)
    if "timestamp" in patient_df.columns and time_window:
        patient_df = patient_df.sort_values("timestamp").tail(time_window)

    # ---- Tabular ----
    numeric_cols = patient_df.select_dtypes(include="number").columns.tolist()

    # Remove target
    if "Outcome" in numeric_cols:
        numeric_cols.remove("Outcome")
    if "target" in numeric_cols:
        numeric_cols.remove("target")

    tabular = patient_df[numeric_cols].mean().to_frame().T

    # ---- Genomic proxy ----
    genomic_cols = ["DiabetesPedigreeFunction"]
    genomic = patient_df[[c for c in genomic_cols if c in patient_df.columns]].mean().to_frame().T

    # ---- Lifestyle proxy ----
    lifestyle_cols = ["BMI", "Pregnancies", "chol"]
    lifestyle = patient_df[[c for c in lifestyle_cols if c in patient_df.columns]].mean().to_frame().T

    features = pd.concat([tabular, genomic, lifestyle], axis=1)

    return features