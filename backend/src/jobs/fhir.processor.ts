import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Logger } from '@nestjs/common';
import { Job } from 'bullmq';
import { PrismaService } from '../prisma/prisma.service';

@Processor('fhir-queue')
export class FhirProcessor extends WorkerHost {
  private readonly logger = new Logger(FhirProcessor.name);

  constructor(private prisma: PrismaService) {
    super();
  }

  async process(job: Job): Promise<any> {
    this.logger.log(`Processing FHIR job ${job.id}`);

    const { jobId, patientId, resourceTypes, since } = job.data;

    try {
      // Update job status to RUNNING
      await this.prisma.job.update({
        where: { id: jobId },
        data: { status: 'RUNNING', progress: 0 },
      });

      // Simulate FHIR data pull steps
      const totalSteps = resourceTypes?.length || 4;

      for (let i = 0; i < totalSteps; i++) {
        const resourceType = resourceTypes?.[i] || `Resource_${i}`;
        this.logger.log(`Fetching ${resourceType} for patient ${patientId}`);

        // In production: Call FHIR R4 endpoint, store raw JSON,
        // normalize into observations/conditions/medications/procedures,
        // map to LOINC/RxNorm/SNOMED codes

        const progress = Math.round(((i + 1) / totalSteps) * 100);
        await this.prisma.job.update({
          where: { id: jobId },
          data: { progress },
        });

        await job.updateProgress(progress);
      }

      // Mark complete
      await this.prisma.job.update({
        where: { id: jobId },
        data: {
          status: 'SUCCEEDED',
          progress: 100,
          resultJson: { resourcesProcessed: totalSteps },
        },
      });

      // Write audit event
      const jobRecord = await this.prisma.job.findUnique({ where: { id: jobId } });
      await this.prisma.auditEvent.create({
        data: {
          orgId: jobRecord?.orgId,
          action: 'FHIR_PULL_COMPLETE',
          targetType: 'job',
          targetId: jobId,
          metadataJson: { resourcesProcessed: totalSteps },
        },
      });

      return { success: true, resourcesProcessed: totalSteps };
    } catch (error: any) {
      await this.prisma.job.update({
        where: { id: jobId },
        data: {
          status: 'FAILED',
          errorText: error.message,
        },
      });

      const jobRecord = await this.prisma.job.findUnique({ where: { id: jobId } });
      await this.prisma.auditEvent.create({
        data: {
          orgId: jobRecord?.orgId,
          action: 'FHIR_PULL_FAILED',
          targetType: 'job',
          targetId: jobId,
          metadataJson: { error: error.message },
        },
      });

      throw error;
    }
  }
}
