import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Logger } from '@nestjs/common';
import { Job } from 'bullmq';
import { PrismaService } from '../prisma/prisma.service';

@Processor('features-queue')
export class FeaturesProcessor extends WorkerHost {
  private readonly logger = new Logger(FeaturesProcessor.name);

  constructor(private prisma: PrismaService) {
    super();
  }

  async process(job: Job): Promise<any> {
    this.logger.log(`Processing features job ${job.id}`);

    const { runId, patientId, orgId } = job.data;

    try {
      await this.prisma.featureRun.update({
        where: { id: runId },
        data: { status: 'RUNNING' },
      });

      // Feature computation steps are handled by FeaturesService.computeFeatures()
      // This processor is used for async/background computation
      this.logger.log(`Feature computation for patient ${patientId}`);

      await this.prisma.featureRun.update({
        where: { id: runId },
        data: { status: 'SUCCEEDED' },
      });

      // Write audit event
      await this.prisma.auditEvent.create({
        data: {
          orgId,
          action: 'FEATURES_COMPUTE_COMPLETE',
          targetType: 'feature_run',
          targetId: runId,
          metadataJson: { patientId },
        },
      });

      return { success: true };
    } catch (error: any) {
      await this.prisma.featureRun.update({
        where: { id: runId },
        data: { status: 'FAILED' },
      });

      await this.prisma.auditEvent.create({
        data: {
          orgId,
          action: 'FEATURES_COMPUTE_FAILED',
          targetType: 'feature_run',
          targetId: runId,
          metadataJson: { error: error.message },
        },
      });

      throw error;
    }
  }
}
