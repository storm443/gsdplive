import pandas as pd
import os


def ingest():
    df = pd.read_csv("data/raw/aizheimer.csv")

    # Drop ID column
    df = df.drop(columns=["ID"], errors="ignore")

    # Encode target
    df["class"] = df["class"].map({
        "P": 1,
        "H": 0
    })

    # Ensure numeric
    df = df.apply(pd.to_numeric, errors="coerce")

    # Drop missing rows
    df = df.dropna()

    # Rename target for consistency
    df = df.rename(columns={"class": "parkinsons"})

    os.makedirs("data/processed", exist_ok=True)
    df.to_csv("data/processed/neuroguard.csv", index=False)

    print("NeuroGuard processed:", df.shape)


if __name__ == "__main__":
    ingest()
