import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { AppConfigService } from '../../config/config.service';
import { GenerateReportDto } from './dto/reporting.dto';
// eslint-disable-next-line @typescript-eslint/no-var-requires
const PDFDocument = require('pdfkit');
import { S3 } from 'aws-sdk';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class ReportingService {
  private s3: S3;
  private readonly logger = new Logger(ReportingService.name);

  constructor(
    private prisma: PrismaService,
    private config: AppConfigService,
  ) {
    this.s3 = new S3({
      endpoint: this.config.minioEndpoint,
      accessKeyId: this.config.minioAccessKey,
      secretAccessKey: this.config.minioSecretKey,
      s3ForcePathStyle: true,
      signatureVersion: 'v4',
    });
  }

  async generateReport(orgId: string, userId: string, dto: GenerateReportDto) {
    // Load inference data
    const inference = await this.prisma.riskInference.findFirst({
      where: { id: dto.inferenceId, orgId },
      include: {
        drivers: true,
        riskModel: true,
        patient: true,
      },
    });

    if (!inference) {
      throw new NotFoundException('Inference not found');
    }

    // Load patient features
    const latestRun = await this.prisma.featureRun.findFirst({
      where: { patientId: dto.patientId, status: 'SUCCEEDED' },
      orderBy: { createdAt: 'desc' },
    });

    let features: any[] = [];
    if (latestRun) {
      const pFeatures = await this.prisma.patientFeature.findMany({
        where: { featureRunId: latestRun.id },
        include: { featureDefinition: true },
      });
      features = pFeatures.map((f) => ({
        name: f.featureDefinition.name,
        value: f.valueNum ?? f.valueText ?? 'N/A',
        unit: f.unit || '',
        asOfTime: f.asOfTime,
      }));
    }

    // Load simulation data if provided
    let simulation: any = null;
    if (dto.simulationId) {
      simulation = await this.prisma.simulation.findFirst({
        where: { id: dto.simulationId, orgId },
        include: { points: { orderBy: { tMonth: 'asc' } } },
      });
    }

    // Load patient conditions and medications
    const conditions = await this.prisma.condition.findMany({
      where: { patientId: dto.patientId },
    });
    const medications = await this.prisma.medication.findMany({
      where: { patientId: dto.patientId },
    });

    // Generate PDF
    const reportId = uuidv4();
    const pdfBuffer = await this.generatePDF(
      orgId,
      reportId,
      inference,
      features,
      conditions,
      medications,
      simulation,
    );

    // Upload to MinIO
    const storagePath = `reports/${orgId}/${dto.patientId}/${reportId}.pdf`;
    try {
      // Ensure bucket exists
      try {
        await this.s3.headBucket({ Bucket: this.config.minioBucket }).promise();
      } catch {
        await this.s3
          .createBucket({ Bucket: this.config.minioBucket })
          .promise();
      }

      await this.s3
        .putObject({
          Bucket: this.config.minioBucket,
          Key: storagePath,
          Body: pdfBuffer,
          ContentType: 'application/pdf',
          ServerSideEncryption: 'AES256',
        })
        .promise();

      // Generate signed URL (1 hour expiry)
      const signedUrl = this.s3.getSignedUrl('getObject', {
        Bucket: this.config.minioBucket,
        Key: storagePath,
        Expires: 3600,
      });

      const expiresAt = new Date(Date.now() + 3600 * 1000);

      // Store report record
      const report = await this.prisma.report.create({
        data: {
          id: reportId,
          orgId,
          patientId: dto.patientId,
          template: dto.template,
          storagePath,
          signedUrl,
          urlExpiresAt: expiresAt,
        },
      });

      // Log access
      await this.prisma.reportAccess.create({
        data: {
          reportId: report.id,
          userId,
        },
      });

      return {
        reportId: report.id,
        pdfUrlSigned: signedUrl,
        expiresAt,
      };
    } catch (error) {
      this.logger.warn(
        'MinIO upload failed — returning report record without signed URL',
      );

      const report = await this.prisma.report.create({
        data: {
          id: reportId,
          orgId,
          patientId: dto.patientId,
          template: dto.template,
          storagePath,
        },
      });

      return {
        reportId: report.id,
        pdfUrlSigned: null,
        expiresAt: null,
        note: 'MinIO not available — PDF was generated but not uploaded',
      };
    }
  }

  private async generatePDF(
    orgId: string,
    reportId: string,
    inference: any,
    features: any[],
    conditions: any[],
    medications: any[],
    simulation: any,
  ): Promise<Buffer> {
    return new Promise((resolve) => {
      const doc = new PDFDocument({ margin: 50 });
      const chunks: Buffer[] = [];

      doc.on('data', (chunk: Buffer) => chunks.push(chunk));
      doc.on('end', () => resolve(Buffer.concat(chunks)));

      // ─── Section 1: Cover Page ──────────────────────────
      doc.fontSize(28).text('GSDP Clinical Risk Report', { align: 'center' });
      doc.moveDown();
      doc.fontSize(12).text(`Report ID: ${reportId}`, { align: 'center' });
      doc.text(`Generated: ${new Date().toISOString()} UTC`, { align: 'center' });
      doc.text(`Organization: ${orgId}`, { align: 'center' });
      doc.text(`Model: ${inference.riskModel.name} v${inference.riskModel.version}`, { align: 'center' });
      doc.moveDown(2);

      // ─── Section 2: Executive Summary ───────────────────
      doc.addPage();
      doc.fontSize(20).text('Executive Summary');
      doc.moveDown();
      const riskPct = (inference.riskScore * 100).toFixed(1);
      const ciLowPct = (inference.ciLow * 100).toFixed(1);
      const ciHighPct = (inference.ciHigh * 100).toFixed(1);
      doc.fontSize(14).text(`10-Year ASCVD Risk: ${riskPct}%`);
      doc.text(`Confidence Interval: ${ciLowPct}% - ${ciHighPct}%`);
      doc.text(`Risk Tier: ${inference.calibrationBand}`);
      doc.text(`Data Freshness: ${inference.status}`);
      doc.moveDown();

      // ─── Section 3: Data Inputs & Completeness ─────────
      doc.fontSize(20).text('Data Inputs & Completeness');
      doc.moveDown();
      for (const f of features.slice(0, 20)) {
        doc.fontSize(10).text(
          `${f.name}: ${f.value} ${f.unit} (as of ${new Date(f.asOfTime).toLocaleDateString()})`,
        );
      }
      if (inference.missingFeatures) {
        doc.moveDown();
        doc.fontSize(12).text('Missing Data:');
        const missing = inference.missingFeatures as string[];
        for (const m of missing) {
          doc.fontSize(10).text(`  • ${m}`);
        }
      }

      // ─── Section 4: Risk Drivers ────────────────────────
      doc.addPage();
      doc.fontSize(20).text('Risk Drivers');
      doc.moveDown();
      for (const driver of inference.drivers) {
        const arrow = driver.direction === 'increasing' ? '↑' : driver.direction === 'decreasing' ? '↓' : '→';
        doc.fontSize(11).text(
          `${arrow} [${driver.groupName}] ${driver.feature}: contribution ${(driver.contribution * 100).toFixed(0)}%`,
        );
        if (driver.evidenceNote) {
          doc.fontSize(9).text(`   ${driver.evidenceNote}`, { indent: 20 });
        }
      }

      // ─── Section 5: Baseline Clinical Context ──────────
      doc.moveDown(2);
      doc.fontSize(20).text('Baseline Clinical Context');
      doc.moveDown();
      doc.fontSize(14).text('Active Conditions:');
      for (const c of conditions.slice(0, 10)) {
        doc.fontSize(10).text(`  • ${c.display || c.snomedCode} (${c.status})`);
      }
      doc.moveDown();
      doc.fontSize(14).text('Current Medications:');
      for (const m of medications.slice(0, 10)) {
        doc.fontSize(10).text(`  • ${m.display || m.rxnormCode} (${m.status})`);
      }

      // ─── Section 6: Prevention Simulator Results ───────
      if (simulation) {
        doc.addPage();
        doc.fontSize(20).text('Prevention Simulator Results');
        doc.moveDown();
        doc.fontSize(12).text(`Scenario: ${simulation.scenarioName}`);
        doc.moveDown();
        for (const point of simulation.points) {
          doc.fontSize(10).text(
            `Month ${point.tMonth}: Risk ${(point.risk * 100).toFixed(1)}% ` +
            `(CI: ${(point.ciLow * 100).toFixed(1)}% - ${(point.ciHigh * 100).toFixed(1)}%)`,
          );
        }
      }

      // ─── Section 7: Action Plan ────────────────────────
      doc.addPage();
      doc.fontSize(20).text('Action Plan');
      doc.moveDown();
      doc.fontSize(12).text('Clinician Prompts:');
      doc.fontSize(10).text('  • Review and confirm all risk factor data');
      doc.fontSize(10).text('  • Discuss statin therapy if LDL elevated');
      doc.fontSize(10).text('  • Confirm blood pressure medication adherence');
      doc.fontSize(10).text('  • Screen for diabetes if HbA1c borderline');
      doc.moveDown();
      doc.fontSize(12).text('Lifestyle Levers:');
      doc.fontSize(10).text('  • Smoking cessation counseling');
      doc.fontSize(10).text('  • 150 min/week moderate exercise');
      doc.fontSize(10).text('  • Mediterranean-style diet');

      // ─── Section 8: Model Card Appendix ────────────────
      doc.moveDown(2);
      doc.fontSize(20).text('Model Card Appendix');
      doc.moveDown();
      doc.fontSize(10).text(`Model: ${inference.riskModel.name}`);
      doc.fontSize(10).text(`Version: ${inference.riskModel.version}`);
      doc.fontSize(10).text(`Training Data: ${inference.riskModel.trainedOn || 'N/A'}`);
      doc.fontSize(10).text(`AUROC: ${inference.riskModel.auroc || 'Pending validation'}`);
      doc.fontSize(10).text(`Intended Use: ${inference.riskModel.intendedUse || 'Primary prevention'}`);

      // ─── Section 9: Disclaimers ────────────────────────
      doc.addPage();
      doc.fontSize(20).text('Disclaimers');
      doc.moveDown();
      doc.fontSize(10).text(
        'This report is for clinical decision support purposes only. ' +
        'It does not constitute medical advice and should not replace ' +
        'clinical judgment.',
      );
      doc.moveDown();
      doc.fontSize(10).text(
        'All risk scores are probabilistic estimates with associated ' +
        'confidence intervals. Individual patient outcomes may vary.',
      );
      doc.moveDown();
      doc.fontSize(10).text(
        'This platform is NOT a gene editing tool. Gene pathway toggles ' +
        'represent influence knobs for scenario simulation only.',
      );
      doc.moveDown();
      doc.fontSize(10).text(
        'Results should be interpreted in the context of the patient\'s ' +
        'full clinical picture and discussed with the care team.',
      );

      doc.end();
    });
  }
}
