import pandas as pd
import os

def ingest():
    df = pd.read_csv("data/raw/sepsis.csv")

    print("Original shape:", df.shape)

    # Drop ID column
    df = df.drop(columns=["ID"], errors="ignore")

    # Fix spelling if needed
    if "Sepssis" in df.columns:
        df.rename(columns={"Sepssis": "sepsis"}, inplace=True)

    # Encode target
    df["sepsis"] = df["sepsis"].map({
        "Positive": 1,
        "Negative": 0
    })

    # Convert all features to numeric
    for col in df.columns:
        if col != "sepsis":
            df[col] = pd.to_numeric(df[col], errors="coerce")

    # Drop missing rows
    df = df.dropna()

    print("Cleaned shape:", df.shape)
    print("Class balance:")
    print(df["sepsis"].value_counts(normalize=True))

    os.makedirs("data/processed", exist_ok=True)

    # Save properly
    df.to_csv("data/processed/infectiscan.csv", index=False)

    print("InfectiScan processed successfully.")

if __name__ == "__main__":
    ingest()
