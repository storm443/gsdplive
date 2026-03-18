import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { FeaturesService } from './features.service';
import { ComputeFeaturesDto } from './dto/features.dto';
import { JwtAuthGuard } from '../../common/guards/jwt.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('Features')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller()
export class FeaturesController {
  constructor(private featuresService: FeaturesService) {}

  @Post('features/compute')
  @Roles('CLINICIAN', 'ORG_ADMIN', 'PLATFORM_ADMIN', 'RESEARCHER')
  @ApiOperation({ summary: 'Compute features for a patient' })
  async computeFeatures(
    @CurrentUser('orgId') orgId: string,
    @Body() dto: ComputeFeaturesDto,
  ) {
    return this.featuresService.computeFeatures(orgId, dto);
  }

  @Get('patients/:id/features')
  @Roles('CLINICIAN', 'ORG_ADMIN', 'PLATFORM_ADMIN', 'RESEARCHER', 'ANALYST')
  @ApiOperation({ summary: 'Get computed features for a patient' })
  @ApiQuery({ name: 'asOfTime', required: false })
  async getPatientFeatures(
    @CurrentUser('orgId') orgId: string,
    @Param('id') patientId: string,
    @Query('asOfTime') asOfTime?: string,
  ) {
    return this.featuresService.getPatientFeatures(orgId, patientId, asOfTime);
  }
}
