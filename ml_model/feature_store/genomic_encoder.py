import pandas as pd

class GenomicEncoder:

    def encode(self, df: pd.DataFrame) -> pd.DataFrame:

        genomic_cols = [
            "APOE4",
            "APOE Genotype",
            "imputed_genotype",
            "DiabetesPedigreeFunction"
        ]

        available = [c for c in genomic_cols if c in df.columns]

        if not available:
            return pd.DataFrame(index=df.index)

        return df[available]