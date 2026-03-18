import pandas as pd
import os

def ingest():

    df = pd.read_csv("data/raw/hypertension.csv")

    df = df.dropna()

    os.makedirs("data/processed", exist_ok=True)
    df.to_csv("data/processed/hyperwatch.csv", index=False)

    print("Processed saved. Shape:", df.shape)

if __name__ == "__main__":
    ingest()
