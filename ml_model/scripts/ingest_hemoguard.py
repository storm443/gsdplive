import pandas as pd
from sklearn.preprocessing import LabelEncoder
from pathlib import Path

RAW_PATH = "data/raw/anemia.csv"
OUT_PATH = "data/processed/hemoguard.csv"

def ingest():
    df = pd.read_csv(RAW_PATH)

    # basic checks
    print("Initial shape:", df.shape)
    print("Missing values:\n", df.isnull().sum())

    # drop missing rows
    df = df.dropna()

    # encode gender
    if "Gender" in df.columns:
        le = LabelEncoder()
        df["Gender"] = le.fit_transform(df["Gender"])

    # save processed data
    Path("data/processed").mkdir(parents=True, exist_ok=True)
    df.to_csv(OUT_PATH, index=False)

    print("Processed shape:", df.shape)
    print("Saved to:", OUT_PATH)

if __name__ == "__main__":
    ingest()
