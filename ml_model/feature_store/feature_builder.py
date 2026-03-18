import pandas as pd
from .genomic_encoder import GenomicEncoder
from .lifestyle_encoder import LifestyleEncoder
from .temporal_aggregator import TemporalAggregator

class FeatureStore:

    def __init__(self, df: pd.DataFrame):
        self.df = df
        self.genomic = GenomicEncoder()
        self.lifestyle = LifestyleEncoder()
        self.temporal = TemporalAggregator()

    def build_patient_features(self, patient_id=None, time_window=None):

        df = self.df.copy()

        if patient_id and "patient_id" in df.columns:
            df = df[df["patient_id"] == patient_id]

        df = self.temporal.aggregate(df, time_window)

        numeric = df.select_dtypes(include="number")
        genomic = self.genomic.encode(df)
        lifestyle = self.lifestyle.encode(df)

        features = pd.concat([numeric, genomic, lifestyle], axis=1)
        return features.drop(columns=["Outcome", "target"], errors="ignore")