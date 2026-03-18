import pandas as pd
import os

def ingest():
    df = pd.read_csv("data/raw/thalassemia.csv")
    os.makedirs("data/processed", exist_ok=True)
    df.to_csv("data/processed/thalguard.csv", index=False)

if __name__ == "__main__":
    ingest()
