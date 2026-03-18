import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { IngestionService } from './ingestion.service';
import { FhirConnectDto, FhirPullDto } from './dto/ingestion.dto';
import { JwtAuthGuard } from '../../common/guards/jwt.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('Ingestion')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('ingest')
export class IngestionController {
  constructor(private ingestionService: IngestionService) {}

  @Post('fhir/connect')
  @Roles('ORG_ADMIN', 'PLATFORM_ADMIN')
  @ApiOperation({ summary: 'Register a FHIR server connection' })
  async connectFhir(
    @CurrentUser('orgId') orgId: string,
    @Body() dto: FhirConnectDto,
  ) {
    return this.ingestionService.connectFhir(orgId, dto);
  }

  @Post('fhir/pull')
  @Roles('CLINICIAN', 'ORG_ADMIN', 'PLATFORM_ADMIN')
  @ApiOperation({ summary: 'Pull FHIR data for a patient (enqueues background job)' })
  async pullFhir(
    @CurrentUser('orgId') orgId: string,
    @Body() dto: FhirPullDto,
  ) {
    return this.ingestionService.pullFhir(orgId, dto);
  }
}
