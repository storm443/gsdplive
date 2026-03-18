# utils/risk_mapper.py

def map_risk(score: float) -> str:
    if score < 0.3:
        return "Low"
    elif score < 0.7:
        return "Medium"
    else:
        return "High"