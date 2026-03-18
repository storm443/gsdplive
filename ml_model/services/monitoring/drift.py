import numpy as np

def detect_drift(training_mean, input_data, threshold=2.5):
    input_mean = np.mean(input_data)
    drift_score = abs(input_mean - training_mean)

    return drift_score > threshold