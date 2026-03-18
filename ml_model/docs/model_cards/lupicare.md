# LupiCare — Lupus Risk Baseline

## 1. Objective
Predict lupus classification risk.

## 2. Dataset
- Structured autoimmune panel
- Target: Lupus (0/1)
- 5-fold stratified CV

## 3. Features
- ANA
- Anti-dsDNA
- CRP
- ESR
- C3
- C4
- etc.

## 4. Model
- Logistic Regression
- 5-fold CV
- Shuffle test

## 5. Performance
- "auroc": 0.9615923744188692,
- "auprc": 0.8108157208839514,
- "f1": 0.7281592848435595,
- "sensitivity": 0.630098452883263,
- "specificity": 0.991325973553318,
- "brier_score": 0.03025485933931192