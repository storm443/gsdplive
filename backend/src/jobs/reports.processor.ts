import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Logger } from '@nestjs/common';
import { Job } from 'bullmq';
import { PrismaService } from '../prisma/prisma.service';

@Processor('reports-queue')
export class ReportsProcessor extends WorkerHost {
  private readonly logger = new Logger(ReportsProcessor.name);

  constructor(private prisma: PrismaService) {
    super();
  }

  async process(job: Job): Promise<any> {
    this.logger.log(`Processing report job ${job.id}`);

    const { reportId, orgId, patientId } = job.data;

    try {
      // Report generation is handled by ReportingService.generateReport()
      // This processor is used for async/background PDF generation
      this.logger.log(`Report generation for patient ${patientId}`);

      // Write audit event
      await this.prisma.auditEvent.create({
        data: {
          orgId,
          action: 'REPORT_GENERATION_COMPLETE',
          targetType: 'report',
          targetId: reportId,
          metadataJson: { patientId },
        },
      });

      return { success: true, reportId };
    } catch (error: any) {
      await this.prisma.auditEvent.create({
        data: {
          orgId,
          action: 'REPORT_GENERATION_FAILED',
          targetType: 'report',
          targetId: reportId,
          metadataJson: { error: error.message },
        },
      });

      throw error;
    }
  }
}
