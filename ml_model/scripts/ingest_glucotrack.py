import pandas as pd
import os

def ingest():
    df = pd.read_csv("data/raw/diabetes.csv")

    df = df.dropna()

    os.makedirs("data/processed", exist_ok=True)
    df.to_csv("data/processed/glucotrack.csv", index=False)

    print("GlucoTrack processed:", df.shape)

if __name__ == "__main__":
    ingest()
