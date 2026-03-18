import { Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { RunSimulationDto } from './dto/simulation.dto';

// Intervention seed data
const SEED_INTERVENTIONS = [
  {
    name: 'moderate_intensity_statin',
    category: 'Lipids',
    evidenceGrade: 'B',
    effectSpecJson: {
      featureDeltas: { ldl: -30 },
      hazardMultipliers: { cvd_event: 0.85 },
      adherenceDecayPerYear: 0.05,
    },
  },
  {
    name: 'high_intensity_statin',
    category: 'Lipids',
    evidenceGrade: 'A',
    effectSpecJson: {
      featureDeltas: { ldl: -50 },
      hazardMultipliers: { cvd_event: 0.78 },
      adherenceDecayPerYear: 0.07,
    },
  },
  {
    name: 'bp_control',
    category: 'BP',
    evidenceGrade: 'A',
    effectSpecJson: {
      featureDeltas: { systolic_bp: -10 },
      hazardMultipliers: { cvd_event: 0.90 },
      adherenceDecayPerYear: 0.04,
    },
  },
  {
    name: 'smoking_cessation',
    category: 'Lifestyle',
    evidenceGrade: 'A',
    effectSpecJson: {
      hazardMultipliers: { cvd_event: 0.70 },
      rampMonths: 24,
      adherenceDecayPerYear: 0.15,
    },
  },
  {
    name: 'exercise_150min_week',
    category: 'Lifestyle',
    evidenceGrade: 'B',
    effectSpecJson: {
      featureDeltas: { bmi: -0.8 },
      hazardMultipliers: { cvd_event: 0.92 },
      adherenceDecayPerYear: 0.10,
    },
  },
  {
    name: 'weight_loss_5_10pct',
    category: 'Lifestyle',
    evidenceGrade: 'B',
    effectSpecJson: {
      featureDeltas: { hba1c: -0.3 },
      hazardMultipliers: { cvd_event: 0.90 },
      adherenceDecayPerYear: 0.12,
    },
  },
  {
    name: 'dietary_mediterranean',
    category: 'Lifestyle',
    evidenceGrade: 'B',
    effectSpecJson: {
      featureDeltas: { triglycerides: -15, crp: -0.5 },
      hazardMultipliers: { cvd_event: 0.93 },
      adherenceDecayPerYear: 0.08,
    },
  },
  {
    name: 'metformin_initiation',
    category: 'Glycemic',
    evidenceGrade: 'A',
    effectSpecJson: {
      featureDeltas: { hba1c: -0.7 },
      hazardMultipliers: { diabetes_progression: 0.80 },
      adherenceDecayPerYear: 0.05,
    },
  },
  {
    name: 'sleep_optimization',
    category: 'Lifestyle',
    evidenceGrade: 'C',
    effectSpecJson: {
      hazardMultipliers: { cvd_event: 0.97 },
      adherenceDecayPerYear: 0.10,
    },
  },
  {
    name: 'aspirin_primary_prevention',
    category: 'Medication',
    evidenceGrade: 'C',
    effectSpecJson: {
      hazardMultipliers: { cvd_event: 0.88 },
      contraindications: ['bleeding_history', 'age_over_70'],
      adherenceDecayPerYear: 0.03,
    },
  },
  {
    name: 'cancer_screening_adherence',
    category: 'Screening',
    evidenceGrade: 'B',
    effectSpecJson: {
      hazardMultipliers: { late_detection_risk: 0.70 },
      adherenceDecayPerYear: 0.05,
    },
  },
  {
    name: 'environmental_exposure_reduction',
    category: 'Lifestyle',
    evidenceGrade: 'C',
    effectSpecJson: {
      featureDeltas: { crp: -0.2 },
      hazardMultipliers: { cvd_event: 0.98 },
      adherenceDecayPerYear: 0.05,
    },
  },
];

@Injectable()
export class SimulationService implements OnModuleInit {
  constructor(private prisma: PrismaService) {}

  async onModuleInit() {
    await this.seedInterventions();
  }

  async seedInterventions() {
    const count = await this.prisma.interventionLibrary.count();
    if (count === 0) {
      for (const intervention of SEED_INTERVENTIONS) {
        await this.prisma.interventionLibrary.create({
          data: intervention,
        });
      }
      console.log('✅ Seeded 12 interventions into intervention_library');
    }
  }

  async getInterventions() {
    const interventions = await this.prisma.interventionLibrary.findMany();
    return {
      interventions: interventions.map((i) => ({
        id: i.id,
        name: i.name,
        category: i.category,
        evidenceGrade: i.evidenceGrade,
      })),
    };
  }

  async runSimulation(orgId: string, dto: RunSimulationDto) {
    // Load baseline inference
    const baseline = await this.prisma.riskInference.findFirst({
      where: { id: dto.baselineInferenceId, orgId },
    });

    if (!baseline) {
      throw new NotFoundException('Baseline inference not found');
    }

    // Load intervention specs
    const interventionIds = dto.interventions.map((i) => i.id);
    const interventionSpecs = await this.prisma.interventionLibrary.findMany({
      where: { id: { in: interventionIds } },
    });

    // Create simulation record
    const simulation = await this.prisma.simulation.create({
      data: {
        orgId,
        patientId: dto.patientId,
        baselineInferenceId: dto.baselineInferenceId,
        scenarioName: dto.scenarioName,
        interventionsJson: dto.interventions as any,
      },
    });

    // Generate trajectory
    const timePoints = [0, 3, 6, 12, 24, 36, 60, 84, 120];
    const baselineRisk = baseline.riskScore;
    const trajectory: Array<{ tMonth: number; risk: number; ciLow: number; ciHigh: number }> = [];

    for (const tMonth of timePoints) {
      let modifiedRisk = baselineRisk;

      for (const spec of interventionSpecs) {
        const effectSpec = spec.effectSpecJson as any;
        const hazardMultipliers = effectSpec.hazardMultipliers || {};
        const adherenceDecay = effectSpec.adherenceDecayPerYear || 0;

        // Apply hazard multiplier for CVD event
        const cvdMultiplier = hazardMultipliers.cvd_event || 1.0;

        // Apply ramp curve (gradual onset)
        const rampMonths = effectSpec.rampMonths || 6;
        const rampFactor = Math.min(1.0, tMonth / rampMonths);

        // Apply adherence decay over time
        const yearsElapsed = tMonth / 12;
        const adherence = Math.max(0.3, 1.0 - adherenceDecay * yearsElapsed);

        // Effective multiplier considering ramp and adherence
        const effectiveMultiplier = 1.0 - (1.0 - cvdMultiplier) * rampFactor * adherence;

        modifiedRisk *= effectiveMultiplier;
      }

      // Ensure risk doesn't go below 0.001 or above 1
      modifiedRisk = Math.max(0.001, Math.min(1.0, modifiedRisk));

      const ciLow = Math.max(0, modifiedRisk * 0.85);
      const ciHigh = Math.min(1, modifiedRisk * 1.15);

      trajectory.push({ tMonth, risk: modifiedRisk, ciLow, ciHigh });

      // Store simulation point
      await this.prisma.simulationPoint.create({
        data: {
          simulationId: simulation.id,
          tMonth,
          risk: modifiedRisk,
          ciLow,
          ciHigh,
        },
      });
    }

    return {
      simulationId: simulation.id,
      scenarioName: dto.scenarioName,
      trajectory,
    };
  }
}
