import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class MonitoringService {
  private readonly logger = new Logger(MonitoringService.name);

  constructor(private prisma: PrismaService) {}

  async getDataQuality(orgId: string) {
    // Get all feature definitions
    const definitions = await this.prisma.featureDefinition.findMany();

    // Get latest features for all patients in org
    const latestRuns = await this.prisma.featureRun.findMany({
      where: { orgId, status: 'SUCCEEDED' },
      orderBy: { createdAt: 'desc' },
      take: 100,
    });

    const runIds = latestRuns.map((r) => r.id);

    const features = await this.prisma.patientFeature.findMany({
      where: { featureRunId: { in: runIds } },
      include: { featureDefinition: true },
    });

    // Compute missingness rates per feature
    const missingness: Record<string, { total: number; missing: number; rate: number }> = {};
    for (const def of definitions) {
      const defFeatures = features.filter(
        (f) => f.featureDefinitionId === def.id,
      );
      const missing = defFeatures.filter(
        (f) => f.valueNum == null && f.valueText == null,
      ).length;

      missingness[def.name] = {
        total: defFeatures.length,
        missing,
        rate: defFeatures.length > 0 ? missing / defFeatures.length : 1,
      };
    }

    // Get last refresh times
    const lastRefresh = latestRuns.length > 0
      ? latestRuns[0].createdAt
      : null;

    return {
      missingness,
      lastRefreshTime: lastRefresh,
      totalPatientsAnalyzed: latestRuns.length,
      unitAnomalyCount: 0, // Placeholder — would check for unusual values
    };
  }

  async getModelDrift(modelId: string) {
    const model = await this.prisma.riskModel.findFirst({
      where: { id: modelId },
    });

    if (!model) {
      return { message: 'Model not found' };
    }

    // Get inference distribution statistics
    const inferences = await this.prisma.riskInference.findMany({
      where: { riskModelId: modelId },
      orderBy: { createdAt: 'desc' },
      take: 1000,
    });

    if (inferences.length === 0) {
      return {
        modelId,
        modelName: model.name,
        totalInferences: 0,
        driftDetected: false,
      };
    }

    const scores = inferences.map((i) => i.riskScore);
    const mean = scores.reduce((a, b) => a + b, 0) / scores.length;
    const variance =
      scores.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / scores.length;
    const stdDev = Math.sqrt(variance);

    // Simple drift detection: check if recent predictions differ from overall
    const recentScores = scores.slice(0, Math.min(50, scores.length));
    const recentMean =
      recentScores.reduce((a, b) => a + b, 0) / recentScores.length;

    const driftDetected = Math.abs(recentMean - mean) > 2 * stdDev;

    return {
      modelId,
      modelName: model.name,
      totalInferences: inferences.length,
      overallMean: mean,
      overallStdDev: stdDev,
      recentMean,
      driftDetected,
      calibrationDrift: Math.abs(recentMean - mean),
      aurocTrend: model.auroc || null,
    };
  }

  async getCohortAlerts(orgId: string) {
    // Check for high-risk patients without recent data
    const recentRuns = await this.prisma.featureRun.findMany({
      where: {
        orgId,
        status: 'SUCCEEDED',
      },
      orderBy: { createdAt: 'desc' },
      take: 50,
    });

    const alerts: Array<{
      type: string;
      severity: string;
      message: string;
      createdAt: Date;
    }> = [];

    // Check for stale data
    const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const staleRuns = recentRuns.filter(
      (r) => r.createdAt < twentyFourHoursAgo,
    );

    if (staleRuns.length > 0) {
      alerts.push({
        type: 'stale_data',
        severity: 'warning',
        message: `${staleRuns.length} patients have feature data older than 24 hours`,
        createdAt: new Date(),
      });
    }

    // Check for failed jobs
    const failedJobs = await this.prisma.job.count({
      where: { orgId, status: 'FAILED' },
    });

    if (failedJobs > 0) {
      alerts.push({
        type: 'failed_jobs',
        severity: 'error',
        message: `${failedJobs} background jobs have failed`,
        createdAt: new Date(),
      });
    }

    return { alerts };
  }
}
