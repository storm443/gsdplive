import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { ComputeFeaturesDto } from './dto/features.dto';

// Feature definitions with LOINC codes and compute rules
const FEATURE_DEFINITIONS = [
  { name: 'age_years', loincCode: null, computeRule: 'derived', unit: 'years' },
  { name: 'sex_at_birth', loincCode: null, computeRule: 'derived', unit: null },
  { name: 'bmi', loincCode: '39156-5', computeRule: 'latest_within_12mo', unit: 'kg/m²' },
  { name: 'systolic_bp', loincCode: '8480-6', computeRule: 'latest_within_12mo', unit: 'mmHg' },
  { name: 'diastolic_bp', loincCode: '8462-4', computeRule: 'latest_within_12mo', unit: 'mmHg' },
  { name: 'smoking_status', loincCode: '72166-2', computeRule: 'latest_within_24mo', unit: null },
  { name: 'family_history_cvd', loincCode: null, computeRule: 'user_input', unit: null },
  { name: 'family_history_diabetes', loincCode: null, computeRule: 'user_input', unit: null },
  { name: 'total_chol', loincCode: '2093-3', computeRule: 'latest_within_12mo', unit: 'mg/dL' },
  { name: 'ldl', loincCode: '2089-1', computeRule: 'latest_within_12mo', unit: 'mg/dL' },
  { name: 'hdl', loincCode: '2085-9', computeRule: 'latest_within_12mo', unit: 'mg/dL' },
  { name: 'triglycerides', loincCode: '2571-8', computeRule: 'latest_within_12mo', unit: 'mg/dL' },
  { name: 'non_hdl', loincCode: null, computeRule: 'derived', unit: 'mg/dL' },
  { name: 'hba1c', loincCode: '4548-4', computeRule: 'latest_within_12mo', unit: '%' },
  { name: 'fasting_glucose', loincCode: '1558-6', computeRule: 'latest_within_12mo', unit: 'mg/dL' },
  { name: 'diabetes_dx', loincCode: null, computeRule: 'derived', unit: null },
  { name: 'on_glucose_lowering_med', loincCode: null, computeRule: 'derived', unit: null },
  { name: 'egfr', loincCode: '33914-3', computeRule: 'latest_within_12mo', unit: 'mL/min/1.73m²' },
  { name: 'creatinine', loincCode: '2160-0', computeRule: 'latest_within_12mo', unit: 'mg/dL' },
  { name: 'crp', loincCode: '1988-5', computeRule: 'latest_within_12mo', unit: 'mg/L' },
  { name: 'hypertension_dx', loincCode: null, computeRule: 'derived', unit: null },
  { name: 'on_antihypertensive', loincCode: null, computeRule: 'derived', unit: null },
  { name: 'prior_mi', loincCode: null, computeRule: 'derived', unit: null },
  { name: 'heart_failure', loincCode: null, computeRule: 'derived', unit: null },
  { name: 'stroke_tia', loincCode: null, computeRule: 'derived', unit: null },
  { name: 'exercise_sessions_per_week', loincCode: null, computeRule: 'user_input', unit: 'sessions/week' },
  { name: 'diet_quality_score', loincCode: null, computeRule: 'user_input', unit: 'score' },
  { name: 'alcohol_use', loincCode: '74013-4', computeRule: 'latest_within_24mo', unit: null },
  { name: 'missingness_score', loincCode: null, computeRule: 'derived', unit: '%' },
  { name: 'last_data_refresh_hours', loincCode: null, computeRule: 'derived', unit: 'hours' },
  { name: 'data_source_count', loincCode: null, computeRule: 'derived', unit: 'count' },
];

@Injectable()
export class FeaturesService {
  constructor(private prisma: PrismaService) {}

  async ensureFeatureDefinitions() {
    for (const def of FEATURE_DEFINITIONS) {
      await this.prisma.featureDefinition.upsert({
        where: { name: def.name },
        update: {},
        create: {
          name: def.name,
          loincCode: def.loincCode,
          computeRule: def.computeRule,
          unit: def.unit,
          description: `Computed feature: ${def.name}`,
        },
      });
    }
  }

  async computeFeatures(orgId: string, dto: ComputeFeaturesDto) {
    const patient = await this.prisma.patient.findFirst({
      where: { id: dto.patientId, orgId },
    });

    if (!patient) {
      throw new NotFoundException('Patient not found');
    }

    const asOfTime = dto.asOfTime ? new Date(dto.asOfTime) : new Date();

    // Create feature run record
    const featureRun = await this.prisma.featureRun.create({
      data: {
        orgId,
        patientId: dto.patientId,
        asOfTime,
      },
    });

    // Ensure feature definitions exist
    await this.ensureFeatureDefinitions();

    // Get all feature definitions
    const definitions = await this.prisma.featureDefinition.findMany();

    // Query patient observations for LOINC-based features
    const observations = await this.prisma.observation.findMany({
      where: {
        patientId: dto.patientId,
        effectiveAt: { lte: asOfTime },
      },
      orderBy: { effectiveAt: 'desc' },
    });

    // Query conditions for derived features
    const conditions = await this.prisma.condition.findMany({
      where: { patientId: dto.patientId },
    });

    // Query medications
    const medications = await this.prisma.medication.findMany({
      where: { patientId: dto.patientId },
    });

    let missingCount = 0;
    const totalFeatures = definitions.length;

    for (const def of definitions) {
      let valueNum: number | null = null;
      let valueText: string | null = null;

      if (def.loincCode && (def.computeRule === 'latest_within_12mo' || def.computeRule === 'latest_within_24mo')) {
        const monthsBack = def.computeRule === 'latest_within_12mo' ? 12 : 24;
        const cutoff = new Date(asOfTime);
        cutoff.setMonth(cutoff.getMonth() - monthsBack);

        const obs = observations.find(
          (o) => o.loincCode === def.loincCode && o.effectiveAt && o.effectiveAt >= cutoff,
        );

        if (obs) {
          valueNum = obs.valueNum;
          valueText = obs.valueText;
        }
      } else if (def.computeRule === 'derived') {
        switch (def.name) {
          case 'age_years':
            if (patient.dob) {
              const ageDiff = asOfTime.getTime() - patient.dob.getTime();
              valueNum = Math.floor(ageDiff / (365.25 * 24 * 60 * 60 * 1000));
            }
            break;
          case 'sex_at_birth':
            valueText = patient.sexAtBirth;
            break;
          case 'non_hdl': {
            const totalChol = observations.find((o) => o.loincCode === '2093-3')?.valueNum;
            const hdl = observations.find((o) => o.loincCode === '2085-9')?.valueNum;
            if (totalChol != null && hdl != null) valueNum = totalChol - hdl;
            break;
          }
          case 'diabetes_dx':
            valueText = conditions.some((c) => c.snomedCode === '73211009') ? 'true' : 'false';
            break;
          case 'hypertension_dx':
            valueText = conditions.some((c) => c.snomedCode === '38341003') ? 'true' : 'false';
            break;
          case 'on_antihypertensive':
          case 'on_glucose_lowering_med':
            valueText = medications.length > 0 ? 'check_needed' : 'false';
            break;
          case 'prior_mi':
            valueText = conditions.some((c) => c.snomedCode === '22298006') ? 'true' : 'false';
            break;
          case 'heart_failure':
            valueText = conditions.some((c) => c.snomedCode === '84114007') ? 'true' : 'false';
            break;
          case 'stroke_tia':
            valueText = conditions.some((c) => c.snomedCode === '230690007' || c.snomedCode === '266257000') ? 'true' : 'false';
            break;
          case 'missingness_score':
            // Will be computed after all other features
            break;
          case 'last_data_refresh_hours': {
            const latestObs = observations[0];
            if (latestObs?.effectiveAt) {
              valueNum = (asOfTime.getTime() - latestObs.effectiveAt.getTime()) / (1000 * 60 * 60);
            }
            break;
          }
          case 'data_source_count': {
            const sources = new Set(observations.map((o) => o.loincCode).filter(Boolean));
            valueNum = sources.size;
            break;
          }
        }
      }

      if (valueNum == null && valueText == null) {
        missingCount++;
      }

      await this.prisma.patientFeature.create({
        data: {
          patientId: dto.patientId,
          featureDefinitionId: def.id,
          featureRunId: featureRun.id,
          valueNum,
          valueText,
          unit: def.unit,
          asOfTime,
        },
      });
    }

    // Update missingness score
    const missingness = (missingCount / totalFeatures) * 100;
    const missingnessDef = definitions.find((d) => d.name === 'missingness_score');
    if (missingnessDef) {
      await this.prisma.patientFeature.updateMany({
        where: {
          featureRunId: featureRun.id,
          featureDefinitionId: missingnessDef.id,
        },
        data: { valueNum: missingness },
      });
    }

    // Mark the feature run as succeeded
    await this.prisma.featureRun.update({
      where: { id: featureRun.id },
      data: { status: 'SUCCEEDED' },
    });

    return { runId: featureRun.id };
  }

  async getPatientFeatures(orgId: string, patientId: string, asOfTime?: string) {
    const patient = await this.prisma.patient.findFirst({
      where: { id: patientId, orgId },
    });

    if (!patient) {
      throw new NotFoundException('Patient not found');
    }

    // Get the latest feature run
    const latestRun = await this.prisma.featureRun.findFirst({
      where: {
        patientId,
        status: 'SUCCEEDED',
        ...(asOfTime ? { asOfTime: { lte: new Date(asOfTime) } } : {}),
      },
      orderBy: { createdAt: 'desc' },
    });

    if (!latestRun) {
      return { features: [] };
    }

    const features = await this.prisma.patientFeature.findMany({
      where: { featureRunId: latestRun.id },
      include: { featureDefinition: true },
    });

    return {
      features: features.map((f) => ({
        name: f.featureDefinition.name,
        version: f.featureDefinition.version,
        valueNum: f.valueNum,
        valueText: f.valueText,
        unit: f.unit,
        asOfTime: f.asOfTime,
      })),
    };
  }
}
