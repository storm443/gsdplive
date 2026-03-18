import pandas as pd
import os

def ingest():
    df = pd.read_csv("data/raw/diabetess.csv")

    # Drop unused columns
    df = df.drop(columns=["year", "location"], errors="ignore")

    # Encode gender
    df["gender"] = df["gender"].map({
        "Male": 0,
        "Female": 1
    })

    # Encode smoking history (simple binary for baseline)
    df["smoking_history"] = df["smoking_history"].map({
        "never": 0,
        "former": 1,
        "current": 1,
        "No Info": 0
    })

    # Target
    df["diabetes"] = df["diabetes"].astype(int)

    # Drop missing
    df = df.dropna()

    os.makedirs("data/processed", exist_ok=True)
    df.to_csv("data/processed/lupicare.csv", index=False)

    print("LupiCare processed:", df.shape)

if __name__ == "__main__":
    ingest()
