import {
  Controller,
  Post,
  Get,
  Body,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { SimulationService } from './simulation.service';
import { RunSimulationDto } from './dto/simulation.dto';
import { JwtAuthGuard } from '../../common/guards/jwt.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('Simulation')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller()
export class SimulationController {
  constructor(private simulationService: SimulationService) {}

  @Get('interventions')
  @Roles('CLINICIAN', 'ORG_ADMIN', 'PLATFORM_ADMIN', 'RESEARCHER', 'ANALYST', 'VIEWER')
  @ApiOperation({ summary: 'Get all available interventions' })
  async getInterventions() {
    return this.simulationService.getInterventions();
  }

  @Post('simulation/run')
  @Roles('CLINICIAN', 'ORG_ADMIN', 'PLATFORM_ADMIN', 'RESEARCHER')
  @ApiOperation({ summary: 'Run a prevention simulation scenario' })
  async runSimulation(
    @CurrentUser('orgId') orgId: string,
    @Body() dto: RunSimulationDto,
  ) {
    return this.simulationService.runSimulation(orgId, dto);
  }
}
