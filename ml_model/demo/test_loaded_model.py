import joblib
import numpy as np

model = joblib.load("artifacts/glucotrack_multimodal.pkl")

# Dummy 13-feature vector (must match feature length)
dummy = np.random.rand(1, 13)

pred = model.predict(dummy)
print("Prediction:", pred)
