import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { PatientsService } from './patients.service';
import { SearchPatientDto, CreateCohortDto } from './dto/patients.dto';
import { JwtAuthGuard } from '../../common/guards/jwt.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('Patients')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller()
export class PatientsController {
  constructor(private patientsService: PatientsService) {}

  @Post('patients/search')
  @Roles('CLINICIAN', 'ORG_ADMIN', 'PLATFORM_ADMIN')
  @ApiOperation({ summary: 'Search for a patient by MRN (SHA-256 hashed)' })
  async searchPatient(
    @CurrentUser('orgId') orgId: string,
    @Body() dto: SearchPatientDto,
  ) {
    return this.patientsService.searchPatient(orgId, dto);
  }

  @Post('cohorts')
  @Roles('CLINICIAN', 'ORG_ADMIN', 'PLATFORM_ADMIN', 'RESEARCHER')
  @ApiOperation({ summary: 'Create a new cohort' })
  async createCohort(
    @CurrentUser('orgId') orgId: string,
    @Body() dto: CreateCohortDto,
  ) {
    return this.patientsService.createCohort(orgId, dto);
  }

  @Get('cohorts/:id')
  @Roles('CLINICIAN', 'ORG_ADMIN', 'PLATFORM_ADMIN', 'RESEARCHER', 'ANALYST')
  @ApiOperation({ summary: 'Get cohort details with member count' })
  async getCohort(
    @CurrentUser('orgId') orgId: string,
    @Param('id') cohortId: string,
  ) {
    return this.patientsService.getCohort(orgId, cohortId);
  }

  @Post('cohorts/:id/refresh')
  @Roles('CLINICIAN', 'ORG_ADMIN', 'PLATFORM_ADMIN', 'RESEARCHER')
  @ApiOperation({ summary: 'Refresh cohort membership (enqueues background job)' })
  async refreshCohort(
    @CurrentUser('orgId') orgId: string,
    @Param('id') cohortId: string,
  ) {
    return this.patientsService.refreshCohort(orgId, cohortId);
  }

  @Get('jobs/:id')
  @Roles('CLINICIAN', 'ORG_ADMIN', 'PLATFORM_ADMIN', 'RESEARCHER', 'ANALYST')
  @ApiOperation({ summary: 'Get job status and progress' })
  async getJob(
    @CurrentUser('orgId') orgId: string,
    @Param('id') jobId: string,
  ) {
    return this.patientsService.getJob(orgId, jobId);
  }
}
