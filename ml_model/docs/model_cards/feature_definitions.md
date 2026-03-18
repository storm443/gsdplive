# Unified Patient Feature Definitions (Sprint 6)

## Demographics
- age: Patient age in years
- sex: 0 = female, 1 = male
- ethnicity: encoded categorical value

## Labs (Aggregated)
- glucose_mean: Mean glucose over last 90 days
- glucose_trend: Difference between latest and oldest glucose in window
- hemoglobin_mean: Mean hemoglobin over last 90 days

## Genomics
- APOE4: Binary risk allele presence
- BRCA1: Variant presence
- HBB: Hemoglobin beta mutation presence

## Lifestyle
- smoking_status: 0/1
- alcohol_use: 0/1
- activity_level: 0–3 scale
- diet_score: 0–10 scale
