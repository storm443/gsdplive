import pandas as pd
import os

def ingest():
    df = pd.read_csv("data/raw/breast-cancer.csv")

    df = df.drop(columns=["id"], errors="ignore")

    # Encode target
    df["diagnosis"] = df["diagnosis"].map({
        "M": 1,
        "B": 0
    })

    df = df.dropna()

    os.makedirs("data/processed", exist_ok=True)
    df.to_csv("data/processed/mammoscan.csv", index=False)

    print("MammoScan processed:", df.shape)

if __name__ == "__main__":
    ingest()
