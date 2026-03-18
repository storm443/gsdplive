import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { FhirConnectDto, FhirPullDto } from './dto/ingestion.dto';

@Injectable()
export class IngestionService {
  private connections: Map<string, FhirConnectDto & { connectionId: string }> =
    new Map();

  constructor(private prisma: PrismaService) {}

  async connectFhir(orgId: string, dto: FhirConnectDto) {
    // Store connection config in memory (in production, store encrypted in DB)
    const connectionId = crypto.randomUUID();
    this.connections.set(connectionId, { ...dto, connectionId });

    return { connectionId };
  }

  async pullFhir(orgId: string, dto: FhirPullDto) {
    // Verify patient exists in org
    const patient = await this.prisma.patient.findFirst({
      where: { id: dto.patientId, orgId },
    });

    if (!patient) {
      throw new NotFoundException('Patient not found in this organization');
    }

    // Create job record
    const job = await this.prisma.job.create({
      data: {
        orgId,
        type: 'fhir_pull',
        inputJson: {
          patientId: dto.patientId,
          resourceTypes: dto.resourceTypes,
          since: dto.since,
        },
      },
    });

    // In production, this would enqueue a BullMQ job:
    // await this.fhirQueue.add('fhir-pull', { jobId: job.id, ...dto });

    return { jobId: job.id };
  }
}
