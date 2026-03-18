import pandas as pd
import os
from sklearn.preprocessing import LabelEncoder


def ingest():
    df = pd.read_csv("data/raw/obesity.csv")

    # Rename target
    df = df.rename(columns={"NObeyesdad": "obesity"})

    
    # Encode categorical columns
    categorical_cols = [
        "Gender",
        "family_history_with_overweight",
        "FAVC",
        "CAEC",
        "SMOKE",
        "SCC",
        "CALC",
        "MTRANS",
        "obesity"
    ]

    le = LabelEncoder()

    for col in categorical_cols:
        if col in df.columns:
            df[col] = le.fit_transform(df[col].astype(str))

    # Remove missing
    df = df.dropna()

    os.makedirs("data/processed", exist_ok=True)
    df.to_csv("data/processed/obesititrack.csv", index=False)

    print("ObesitiTrack processed:", df.shape)


if __name__ == "__main__":
    ingest()
