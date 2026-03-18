# NeuroGuard AI®

## 1. Overview
NeuroGuard AI® predicts Alzheimer’s disease status using
cognitive, demographic, and genetic-related variables.

Designed for early detection research and cognitive decline modeling.

Not for clinical deployment.

---

## 2. Dataset

- Source: Public Alzheimer dataset
- Rows: 178
- Target: Diagnosis (binary)
- Task: Binary classification

---

## 3. Features

- Age
- Gender
- Education
- APOE genotype
- MMSE score
- Genetic indicators

Categorical variables encoded.
Features standardized before training.

---

## 4. Model

- Algorithm: Logistic Regression
- 5-fold Stratified Cross Validation
- StandardScaler pipeline
- Fixed random seed

---

## 5. Evaluation Metrics

| Metric | Value |
|--------|-------|
| AUROC | 0.9070 |
| AUPRC | 0.8719 |
| F1 Score | 0.8492 |
| Sensitivity | 0.8539 |
| Specificity | 0.8353 |
| Brier Score | 0.1376 |

---

## 6. Interpretation

- Good discriminative performance (AUROC > 0.90)
- Balanced sensitivity and specificity
- Reasonable calibration (moderate Brier score)

---

## 7. Limitations

- Small dataset (n=178)
- No external cohort validation
- Genetic features simplified encoding
- No SHAP/interpretability analysis yet

---

## 8. Intended Use

- Research in Alzheimer risk modeling
- Educational ML framework
- Pipeline validation within GSDP

Not approved for medical use.

---

## 9. Artifacts

Saved in:
artifacts/neuroguard/

- eval.json
- confusion_matrix.png
- roc_curve.png
- pr_curve.png
- calibration_curve.png
