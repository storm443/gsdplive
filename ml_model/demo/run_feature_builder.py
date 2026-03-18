
from services.feature_store.feature_builder import build_patient_features, feature_dict_to_array

sample_patient = {
    "demographics": {
        "age": 52,
        "sex": 1,
        "ethnicity": 2
    },
    "labs": {
        "glucose": [120, 130, 140, 135, 150],
        "hemoglobin": [9.5, 9.8, 10.1]
    },
    "genomics": {
        "APOE4": True,
        "BRCA1": False,
        "HBB": True
    },
    "lifestyle": {
        "smoking_status": 0,
        "alcohol_use": 1,
        "activity_level": 2,
        "diet_score": 6
    }
}

features = build_patient_features(sample_patient)
feature_array = feature_dict_to_array(features)

print("Feature Dictionary:")
print(features)

print("\nFeature Vector:")
print(feature_array)
