import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { MonitoringService } from './monitoring.service';
import { JwtAuthGuard } from '../../common/guards/jwt.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('Monitoring')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('monitoring')
export class MonitoringController {
  constructor(private monitoringService: MonitoringService) {}

  @Get('data-quality')
  @Roles('ORG_ADMIN', 'PLATFORM_ADMIN', 'ANALYST')
  @ApiOperation({ summary: 'Get data quality metrics for an org' })
  @ApiQuery({ name: 'orgId', required: false })
  async getDataQuality(
    @CurrentUser('orgId') orgId: string,
    @Query('orgId') queryOrgId?: string,
  ) {
    return this.monitoringService.getDataQuality(queryOrgId || orgId);
  }

  @Get('model-drift')
  @Roles('ORG_ADMIN', 'PLATFORM_ADMIN', 'ANALYST', 'RESEARCHER')
  @ApiOperation({ summary: 'Get model prediction drift metrics' })
  @ApiQuery({ name: 'modelId', required: true })
  async getModelDrift(@Query('modelId') modelId: string) {
    return this.monitoringService.getModelDrift(modelId);
  }

  @Get('cohort-alerts')
  @Roles('CLINICIAN', 'ORG_ADMIN', 'PLATFORM_ADMIN', 'ANALYST')
  @ApiOperation({ summary: 'Get active alerts for the current org' })
  async getCohortAlerts(@CurrentUser('orgId') orgId: string) {
    return this.monitoringService.getCohortAlerts(orgId);
  }
}
