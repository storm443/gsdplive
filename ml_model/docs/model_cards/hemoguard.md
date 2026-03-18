# HemoGuard AI® — Sickle Cell Anemia Risk Model

## Overview
HemoGuard AI® predicts complications and disease severity risk in patients with Sickle Cell Anemia (SCA) using tabular clinical and laboratory data.

## Intended Use
- Risk stratification support
- Monitoring disease progression
- Research use only (not for clinical diagnosis)

## Data
- Dataset: PL-GLab-AnemiaDiseaseDataset.csv
- Features: Hemoglobin (HGB), RBC count, clinical markers
- Target: Diseased (binary)

## Model
- Algorithm: Logistic Regression
- Preprocessing: StandardScaler
- Class balancing: Not applied
- Train/Test Split: 97/3

## Metrics
- Accuracy: 0.99
- AUROC: 0.99
- F1 Score: 0.98

## Limitations
- Small test split
- No external validation
- No demographic subgroup evaluation

## Ethical Considerations
- Not intended for medical decision-making
- Requires physician oversight

## Version
v0.1 — Baseline Model
