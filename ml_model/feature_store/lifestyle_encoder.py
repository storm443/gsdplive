import pandas as pd

class LifestyleEncoder:

    def encode(self, df: pd.DataFrame) -> pd.DataFrame:

        lifestyle_cols = [
            "BMI",
            "Pregnancies",
            "chol",
            "exang"
        ]

        available = [c for c in lifestyle_cols if c in df.columns]

        if not available:
            return pd.DataFrame(index=df.index)

        return df[available]