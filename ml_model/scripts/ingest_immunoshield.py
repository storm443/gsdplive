import pandas as pd
import os

def ingest():
    df = pd.read_csv("data/raw/aids.csv")

    df = df.drop(columns=["id"], errors="ignore")

    df["label"] = df["label"].astype(int)

    os.makedirs("data/processed", exist_ok=True)
    df.to_csv("data/processed/immunoshield.csv", index=False)

    print("ImmunoShield processed:", df.shape)

if __name__ == "__main__":
    ingest()
