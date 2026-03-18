import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { ReportingService } from './reporting.service';
import { GenerateReportDto } from './dto/reporting.dto';
import { JwtAuthGuard } from '../../common/guards/jwt.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('Reporting')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('reports')
export class ReportingController {
  constructor(private reportingService: ReportingService) {}

  @Post('generate')
  @Roles('CLINICIAN', 'ORG_ADMIN', 'PLATFORM_ADMIN')
  @ApiOperation({ summary: 'Generate a clinical risk PDF report' })
  async generateReport(
    @CurrentUser('orgId') orgId: string,
    @CurrentUser('userId') userId: string,
    @Body() dto: GenerateReportDto,
  ) {
    return this.reportingService.generateReport(orgId, userId, dto);
  }
}
