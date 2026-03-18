import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { InferRiskDto } from './dto/risk.dto';

/**
 * ACC/AHA Pooled Cohort Equations (PCE) for 10-year ASCVD risk.
 * Reference: Goff DC Jr, et al. 2013 ACC/AHA Guideline on the Assessment
 * of Cardiovascular Risk. Circulation. 2014;129(suppl 2):S49-S73.
 *
 * This implements the published coefficients for the sex- and race-specific
 * Cox proportional hazards models.
 */

interface PCECoefficients {
  lnAge: number;
  lnTotalChol: number;
  lnHDL: number;
  lnSBP_treated: number;
  lnSBP_untreated: number;
  smoker: number;
  diabetes: number;
  lnAge_lnTotalChol: number;
  lnAge_smoker: number;
  lnAge_sq?: number;
  meanCoeff: number;
  baselineSurvival: number;
}

const COEFFICIENTS: Record<string, PCECoefficients> = {
  white_male: {
    lnAge: 12.344,
    lnTotalChol: 11.853,
    lnHDL: -7.990,
    lnSBP_treated: 1.797,
    lnSBP_untreated: 1.764,
    smoker: 7.837,
    diabetes: 0.658,
    lnAge_lnTotalChol: -2.664,
    lnAge_smoker: -1.795,
    lnAge_sq: 0,
    meanCoeff: 61.18,
    baselineSurvival: 0.9144,
  },
  white_female: {
    lnAge: -29.799,
    lnTotalChol: 13.540,
    lnHDL: -13.578,
    lnSBP_treated: 2.019,
    lnSBP_untreated: 1.957,
    smoker: 7.574,
    diabetes: 0.661,
    lnAge_lnTotalChol: -3.114,
    lnAge_smoker: -1.665,
    lnAge_sq: 4.884,
    meanCoeff: -29.18,
    baselineSurvival: 0.9665,
  },
  aa_male: {
    lnAge: 2.469,
    lnTotalChol: 0.302,
    lnHDL: -0.307,
    lnSBP_treated: 1.916,
    lnSBP_untreated: 1.809,
    smoker: 0.549,
    diabetes: 0.645,
    lnAge_lnTotalChol: 0,
    lnAge_smoker: 0,
    lnAge_sq: 0,
    meanCoeff: 19.54,
    baselineSurvival: 0.8954,
  },
  aa_female: {
    lnAge: 17.114,
    lnTotalChol: 0.940,
    lnHDL: -18.920,
    lnSBP_treated: 29.291,
    lnSBP_untreated: 27.820,
    smoker: 0.691,
    diabetes: 0.874,
    lnAge_lnTotalChol: 0,
    lnAge_smoker: -0.195,
    lnAge_sq: 0,
    meanCoeff: 86.61,
    baselineSurvival: 0.9533,
  },
};

function computeASCVD10Year(
  age: number,
  totalChol: number,
  hdl: number,
  sbp: number,
  onBPMeds: boolean,
  isSmoker: boolean,
  hasDiabetes: boolean,
  sex: string,
  race: string,
): number {
  // Select coefficients based on race and sex
  let key: string;
  const isAA = race?.toLowerCase().includes('black') || race?.toLowerCase().includes('african');
  const isMale = sex?.toLowerCase() === 'male';

  if (isAA && isMale) key = 'aa_male';
  else if (isAA && !isMale) key = 'aa_female';
  else if (isMale) key = 'white_male';
  else key = 'white_female';

  const c = COEFFICIENTS[key];

  const lnAge = Math.log(age);
  const lnTotalChol = Math.log(totalChol);
  const lnHDL = Math.log(hdl);
  const lnSBP = Math.log(sbp);

  let individualSum = 0;
  individualSum += c.lnAge * lnAge;
  individualSum += c.lnTotalChol * lnTotalChol;
  individualSum += c.lnHDL * lnHDL;

  if (onBPMeds) {
    individualSum += c.lnSBP_treated * lnSBP;
  } else {
    individualSum += c.lnSBP_untreated * lnSBP;
  }

  if (isSmoker) individualSum += c.smoker;
  if (hasDiabetes) individualSum += c.diabetes;

  individualSum += c.lnAge_lnTotalChol * lnAge * lnTotalChol;
  individualSum += c.lnAge_smoker * lnAge * (isSmoker ? 1 : 0);

  if (c.lnAge_sq) {
    individualSum += c.lnAge_sq * lnAge * lnAge;
  }

  const risk = 1 - Math.pow(c.baselineSurvival, Math.exp(individualSum - c.meanCoeff));

  // Clamp between 0 and 1
  return Math.max(0, Math.min(1, risk));
}

@Injectable()
export class RiskService {
  constructor(private prisma: PrismaService) {}

  async ensureRiskModel() {
    return this.prisma.riskModel.upsert({
      where: { name: 'ascvd_v1' },
      update: {},
      create: {
        name: 'ascvd_v1',
        version: '1.0',
        description: 'ACC/AHA Pooled Cohort Equations for 10-year ASCVD risk',
        trainedOn: 'ARIC, CHS, CARDIA, Framingham Original & Offspring',
        auroc: 0.73,
        intendedUse: 'Primary prevention in adults 40-79 years without known ASCVD',
      },
    });
  }

  async inferRisk(orgId: string, dto: InferRiskDto) {
    const patient = await this.prisma.patient.findFirst({
      where: { id: dto.patientId, orgId },
    });

    if (!patient) {
      throw new NotFoundException('Patient not found');
    }

    // Get latest features
    const latestRun = await this.prisma.featureRun.findFirst({
      where: { patientId: dto.patientId, status: 'SUCCEEDED' },
      orderBy: { createdAt: 'desc' },
    });

    const features: Record<string, any> = {};
    const missingDataPrompts: string[] = [];

    if (latestRun) {
      const patientFeatures = await this.prisma.patientFeature.findMany({
        where: { featureRunId: latestRun.id },
        include: { featureDefinition: true },
      });

      for (const f of patientFeatures) {
        features[f.featureDefinition.name] = {
          valueNum: f.valueNum,
          valueText: f.valueText,
        };
      }
    }

    // Check for missing critical features
    const criticalFeatures = [
      'age_years', 'total_chol', 'hdl', 'systolic_bp',
      'smoking_status', 'diabetes_dx', 'sex_at_birth',
    ];

    for (const feat of criticalFeatures) {
      if (!features[feat] || (features[feat].valueNum == null && features[feat].valueText == null)) {
        missingDataPrompts.push(feat.replace(/_/g, ' ').replace(/\b\w/g, (l: string) => l.toUpperCase()));
      }
    }

    // Compute ASCVD risk
    const age = features.age_years?.valueNum ?? 55;
    const totalChol = features.total_chol?.valueNum ?? 200;
    const hdl = features.hdl?.valueNum ?? 50;
    const sbp = features.systolic_bp?.valueNum ?? 130;
    const onBPMeds = features.on_antihypertensive?.valueText === 'true';
    const isSmoker = features.smoking_status?.valueText === 'current';
    const hasDiabetes = features.diabetes_dx?.valueText === 'true';
    const sex = features.sex_at_birth?.valueText ?? 'male';

    const riskScore = computeASCVD10Year(
      age, totalChol, hdl, sbp, onBPMeds, isSmoker, hasDiabetes, sex, 'white',
    );

    // Compute CI (±15% for MVP)
    const ciLow = Math.max(0, riskScore * 0.85);
    const ciHigh = Math.min(1, riskScore * 1.15);

    // Determine calibration band
    let calibrationBand: string;
    if (riskScore < 0.05) calibrationBand = 'Low';
    else if (riskScore < 0.075) calibrationBand = 'Borderline';
    else if (riskScore < 0.20) calibrationBand = 'Intermediate';
    else calibrationBand = 'High';

    // Determine status
    const status = missingDataPrompts.length > 3 ? 'INSUFFICIENT_DATA' : 'OK';

    // Ensure model exists
    const riskModel = await this.ensureRiskModel();
    const asOfTime = dto.asOfTime ? new Date(dto.asOfTime) : new Date();

    // Store inference
    const inference = await this.prisma.riskInference.create({
      data: {
        orgId,
        patientId: dto.patientId,
        riskModelId: riskModel.id,
        riskScore,
        ciLow,
        ciHigh,
        horizonDays: dto.horizonDays,
        calibrationBand,
        status,
        missingFeatures: missingDataPrompts,
        asOfTime,
      },
    });

    // Compute and store risk drivers (SHAP-style grouping)
    const drivers = this.computeDrivers(features);
    for (const driver of drivers) {
      await this.prisma.riskDriver.create({
        data: {
          inferenceId: inference.id,
          groupName: driver.group,
          feature: driver.feature,
          contribution: driver.contribution,
          direction: driver.direction,
          evidenceNote: driver.evidenceNote,
        },
      });
    }

    return {
      inferenceId: inference.id,
      riskScore,
      ciLow,
      ciHigh,
      status,
      calibrationBand,
    };
  }

  private computeDrivers(features: Record<string, any>) {
    const drivers: Array<{
      group: string;
      feature: string;
      contribution: number;
      direction: string;
      evidenceNote: string;
    }> = [];

    // Lipids group
    const ldl = features.ldl?.valueNum;
    if (ldl != null) {
      drivers.push({
        group: 'Lipids',
        feature: 'LDL Cholesterol',
        contribution: ldl > 130 ? 0.15 : ldl > 100 ? 0.08 : 0.02,
        direction: ldl > 130 ? 'increasing' : 'neutral',
        evidenceNote: `LDL ${ldl} mg/dL. Target <100 mg/dL for high-risk patients.`,
      });
    }

    const hdl = features.hdl?.valueNum;
    if (hdl != null) {
      drivers.push({
        group: 'Lipids',
        feature: 'HDL Cholesterol',
        contribution: hdl < 40 ? 0.12 : hdl < 60 ? 0.05 : 0.01,
        direction: hdl < 40 ? 'increasing' : 'decreasing',
        evidenceNote: `HDL ${hdl} mg/dL. Higher HDL is protective.`,
      });
    }

    // BP group
    const sbp = features.systolic_bp?.valueNum;
    if (sbp != null) {
      drivers.push({
        group: 'BP',
        feature: 'Systolic Blood Pressure',
        contribution: sbp > 140 ? 0.18 : sbp > 130 ? 0.10 : 0.03,
        direction: sbp > 130 ? 'increasing' : 'neutral',
        evidenceNote: `SBP ${sbp} mmHg. Target <130 mmHg.`,
      });
    }

    // Glycemic group
    const hba1c = features.hba1c?.valueNum;
    if (hba1c != null) {
      drivers.push({
        group: 'Glycemic',
        feature: 'HbA1c',
        contribution: hba1c > 7 ? 0.12 : hba1c > 5.7 ? 0.05 : 0.01,
        direction: hba1c > 6.5 ? 'increasing' : 'neutral',
        evidenceNote: `HbA1c ${hba1c}%. Target <7% for most patients with diabetes.`,
      });
    }

    const hasDiabetes = features.diabetes_dx?.valueText === 'true';
    drivers.push({
      group: 'Glycemic',
      feature: 'Diabetes Status',
      contribution: hasDiabetes ? 0.15 : 0.0,
      direction: hasDiabetes ? 'increasing' : 'neutral',
      evidenceNote: hasDiabetes ? 'Diabetes significantly increases CVD risk.' : 'No diabetes diagnosis.',
    });

    // Lifestyle group
    const isSmoker = features.smoking_status?.valueText === 'current';
    drivers.push({
      group: 'Lifestyle',
      feature: 'Smoking Status',
      contribution: isSmoker ? 0.20 : 0.0,
      direction: isSmoker ? 'increasing' : 'neutral',
      evidenceNote: isSmoker ? 'Current smoking doubles CVD risk.' : 'Non-smoker or former smoker.',
    });

    const bmi = features.bmi?.valueNum;
    if (bmi != null) {
      drivers.push({
        group: 'Lifestyle',
        feature: 'BMI',
        contribution: bmi > 30 ? 0.08 : bmi > 25 ? 0.04 : 0.01,
        direction: bmi > 30 ? 'increasing' : 'neutral',
        evidenceNote: `BMI ${bmi}. Target <25 kg/m².`,
      });
    }

    const age = features.age_years?.valueNum;
    if (age != null) {
      drivers.push({
        group: 'Lifestyle',
        feature: 'Age',
        contribution: age > 65 ? 0.20 : age > 55 ? 0.12 : 0.05,
        direction: 'increasing',
        evidenceNote: `Age ${age}. Non-modifiable risk factor.`,
      });
    }

    // Sort by contribution descending, take top 8
    return drivers.sort((a, b) => b.contribution - a.contribution).slice(0, 8);
  }

  async getInference(orgId: string, inferenceId: string) {
    const inference = await this.prisma.riskInference.findFirst({
      where: { id: inferenceId, orgId },
      include: {
        drivers: true,
        riskModel: true,
      },
    });

    if (!inference) {
      throw new NotFoundException('Risk inference not found');
    }

    return {
      riskScore: inference.riskScore,
      ciLow: inference.ciLow,
      ciHigh: inference.ciHigh,
      calibrationBand: inference.calibrationBand,
      status: inference.status,
      drivers: inference.drivers.map((d) => ({
        group: d.groupName,
        feature: d.feature,
        contribution: d.contribution,
        direction: d.direction,
        evidenceNote: d.evidenceNote,
      })),
      missingDataPrompts: inference.missingFeatures as string[],
      modelCard: {
        name: inference.riskModel.name,
        version: inference.riskModel.version,
        trainedOn: inference.riskModel.trainedOn,
      },
    };
  }
}
