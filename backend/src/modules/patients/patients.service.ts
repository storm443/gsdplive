import { Injectable, NotFoundException } from '@nestjs/common';
import { createHash } from 'crypto';
import { PrismaService } from '../../prisma/prisma.service';
import { SearchPatientDto, CreateCohortDto } from './dto/patients.dto';

@Injectable()
export class PatientsService {
  constructor(private prisma: PrismaService) {}

  private hashMrn(mrn: string): string {
    return createHash('sha256').update(mrn).digest('hex');
  }

  async searchPatient(orgId: string, dto: SearchPatientDto) {
    const mrnHash = this.hashMrn(dto.mrn);

    const identifier = await this.prisma.patientIdentifier.findFirst({
      where: {
        system: 'MRN',
        valueHash: mrnHash,
        patient: { orgId },
      },
      include: {
        patient: {
          select: {
            id: true,
            dob: true,
            sexAtBirth: true,
            genderIdentity: true,
          },
        },
      },
    });

    if (!identifier) {
      throw new NotFoundException('Patient not found');
    }

    return {
      patientId: identifier.patient.id,
      dob: identifier.patient.dob,
      sexAtBirth: identifier.patient.sexAtBirth,
      genderIdentity: identifier.patient.genderIdentity,
    };
  }

  async createCohort(orgId: string, dto: CreateCohortDto) {
    const cohort = await this.prisma.cohort.create({
      data: {
        orgId,
        name: dto.name,
        criteriaJson: dto.criteriaJson,
      },
    });

    return { cohortId: cohort.id };
  }

  async getCohort(orgId: string, cohortId: string) {
    const cohort = await this.prisma.cohort.findFirst({
      where: { id: cohortId, orgId },
      include: {
        _count: { select: { members: true } },
      },
    });

    if (!cohort) {
      throw new NotFoundException('Cohort not found');
    }

    return {
      cohortId: cohort.id,
      name: cohort.name,
      criteriaJson: cohort.criteriaJson,
      memberCount: cohort._count.members,
      createdAt: cohort.createdAt,
    };
  }

  async getJob(orgId: string, jobId: string) {
    const job = await this.prisma.job.findFirst({
      where: { id: jobId, orgId },
    });

    if (!job) {
      throw new NotFoundException('Job not found');
    }

    return {
      jobId: job.id,
      status: job.status,
      progress: job.progress,
      errorText: job.errorText,
      resultJson: job.resultJson,
    };
  }

  async refreshCohort(orgId: string, cohortId: string) {
    const cohort = await this.prisma.cohort.findFirst({
      where: { id: cohortId, orgId },
    });

    if (!cohort) {
      throw new NotFoundException('Cohort not found');
    }

    const job = await this.prisma.job.create({
      data: {
        orgId,
        type: 'cohort_refresh',
        inputJson: { cohortId },
      },
    });

    return { jobId: job.id };
  }
}
