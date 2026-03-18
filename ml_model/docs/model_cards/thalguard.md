# ThalGuard AI® — Thalassemia Severity Classification

## Overview
ThalGuard AI® classifies Thalassemia cases into Normal, Medium, and Critical categories.

## Intended Use
- Severity categorization
- Research and monitoring

## Data
- Dataset: PL-GLab-ThalassemiaDiseaseDataset.csv
- Target: Diagnosis (mapped to 0,1,2)
- Class balancing: SMOTE applied

## Model
- Algorithm: Random Forest (n_estimators=60)
- Split: Train/Validation/Test
- Oversampling: SMOTE

## Metrics
- Validation Accuracy: 0.99
- Test Accuracy: 0.99

## Limitations
- Synthetic balancing via SMOTE
- No temporal validation

## Version
v0.1 — Baseline Random Forest
