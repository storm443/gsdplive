import pandas as pd

class TemporalAggregator:

    def aggregate(self, df: pd.DataFrame, time_window=None):

        if "timestamp" not in df.columns:
            return df

        df = df.sort_values("timestamp")

        if time_window:
            cutoff = df["timestamp"].max() - pd.Timedelta(days=time_window)
            df = df[df["timestamp"] >= cutoff]

        return df.groupby("patient_id").mean().reset_index()