from pydantic import BaseModel, field_validator
from typing import Dict, Union


class PredictionRequest(BaseModel):
    features: Dict[str, Union[str, float, int]]

    @field_validator("features")
    @classmethod
    def validate_values(cls, v):
        for key, value in v.items():
            if isinstance(value, (int, float)):
                if value < 0:
                    raise ValueError(f"{key} cannot be negative")
        return v


class PredictionResponse(BaseModel):
    model: str
    risk_score: float
    prediction: str