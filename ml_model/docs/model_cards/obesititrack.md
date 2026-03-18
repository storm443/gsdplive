# ObesitiTrack AI®

## 1. Overview
ObesitiTrack AI® is designed to classify obesity levels using demographic,
lifestyle, and behavioral features. The model predicts obesity category
for preventive health intervention and monitoring.

This model is intended for research and educational purposes only.

---

## 2. Dataset

- Source: Public obesity dataset
- Rows: 2,112
- Target: `NObeyesdad`
- Type: Multiclass classification

### Target Classes
- Normal_Weight
- Overweight_Level_I
- Overweight_Level_II
- Obesity_Type_I
- Obesity_Type_II
- Obesity_Type_III

---

## 3. Features

- Gender
- Age
- Height
- Weight
- Family history
- Eating habits
- Physical activity
- Smoking
- Alcohol consumption
- Transportation type

All categorical variables were label encoded.
Numeric features were standardized.

---

## 4. Model

- Algorithm: Logistic Regression (Multinomial)
- Cross-validation: 5-fold StratifiedKFold
- Scaling: StandardScaler
- Random seed fixed for reproducibility

---

## 5. Evaluation Metrics

| Metric | Value |
|--------|-------|
| AUROC (OvR) | 0.9840 |
| F1 (macro) | 0.8714 |
| Brier Score | 0.9583 |

Note:
- Sensitivity and specificity are not reported for multiclass.
- AUPRC not applicable in current implementation.

---

## 6. Strengths

- Strong class separation (high AUROC)
- Stable cross-validation performance
- Fully reproducible pipeline

---

## 7. Limitations

- No external validation dataset
- No subgroup bias evaluation yet
- No calibration tuning for multiclass

---

## 8. Intended Use

- Risk stratification
- Preventive health modeling research
- Educational ML demonstrations

Not for medical diagnosis.

---

## 9. Artifacts

Saved in:
artifacts/obesititrack/

- eval.json
- confusion_matrix.png
- trained model (MLflow)
