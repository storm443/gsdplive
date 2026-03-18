import pandas as pd
import os
df = pd.read_csv("data/raw/hepatitis.csv")

df = df.drop(columns=["id"], errors="ignore")

df["Category"] = df["Category"].apply(
    lambda x: 0 if "Blood Donor" in str(x) else 1
)

df["Sex"] = df["Sex"].map({"m": 0, "f": 1})

df = df.replace("?", pd.NA)
df = df.dropna()

df = df.apply(pd.to_numeric)

os.makedirs("data/processed", exist_ok=True)
df.to_csv("data/processed/hepataclear.csv", index=False)
