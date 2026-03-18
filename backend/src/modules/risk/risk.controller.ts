import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { RiskService } from './risk.service';
import { InferRiskDto } from './dto/risk.dto';
import { JwtAuthGuard } from '../../common/guards/jwt.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('Risk')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('risk')
export class RiskController {
  constructor(private riskService: RiskService) {}

  @Post('infer')
  @Roles('CLINICIAN', 'ORG_ADMIN', 'PLATFORM_ADMIN', 'RESEARCHER')
  @ApiOperation({ summary: 'Run ASCVD risk inference for a patient' })
  async inferRisk(
    @CurrentUser('orgId') orgId: string,
    @Body() dto: InferRiskDto,
  ) {
    return this.riskService.inferRisk(orgId, dto);
  }

  @Get(':inferenceId')
  @Roles('CLINICIAN', 'ORG_ADMIN', 'PLATFORM_ADMIN', 'RESEARCHER', 'ANALYST')
  @ApiOperation({ summary: 'Get full risk inference with drivers and model card' })
  async getInference(
    @CurrentUser('orgId') orgId: string,
    @Param('inferenceId') inferenceId: string,
  ) {
    return this.riskService.getInference(orgId, inferenceId);
  }
}
