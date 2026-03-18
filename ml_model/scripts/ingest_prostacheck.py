import pandas as pd
import os


def ingest():

    # Load raw dataset
    df = pd.read_csv("data/raw/prostate_cancer.csv")

    # -------------------------
    # Basic Cleaning
    # -------------------------

    # Drop ID column
    if "id" in df.columns:
        df = df.drop(columns=["id"])

    # Strip spaces in column names
    df.columns = df.columns.str.strip()

    # -------------------------
    # Target Encoding
    # -------------------------
    df["diagnosis_result"] = df["diagnosis_result"].str.strip()

    df["diagnosis_result"] = df["diagnosis_result"].map({
        "M": 1,
        "B": 0
    })

    # -------------------------
    # Encode categorical columns
    # -------------------------

    if "family_history" in df.columns:
        df["family_history"] = df["family_history"].map({
            1: 1,
            0: 0,
            "Yes": 1,
            "No": 0
        })

    if "smoking_status" in df.columns:
        df["smoking_status"] = df["smoking_status"].map({
            "Never": 0,
            "Former": 1,
            "Current": 2
        })

    # -------------------------
    # Drop missing values
    # -------------------------
    df = df.dropna()

    # -------------------------
    # Ensure numeric types
    # -------------------------
    for col in df.columns:
        if col != "diagnosis_result":
            df[col] = pd.to_numeric(df[col], errors="coerce")

    df = df.dropna()

    # -------------------------
    # Save processed file
    # -------------------------
    os.makedirs("data/processed", exist_ok=True)

    df.to_csv("data/processed/prostacheck.csv", index=False)

    print("ProstaCheck processed:", df.shape)


if __name__ == "__main__":
    ingest()
