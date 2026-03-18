import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { KnowledgeGraphService } from './knowledge-graph.service';
import { KGSearchDto } from './dto/kg.dto';
import { JwtAuthGuard } from '../../common/guards/jwt.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';

@ApiTags('Knowledge Graph')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('kg')
export class KnowledgeGraphController {
  constructor(private kgService: KnowledgeGraphService) {}

  @Get('gene/:symbol')
  @Roles('CLINICIAN', 'ORG_ADMIN', 'PLATFORM_ADMIN', 'RESEARCHER', 'ANALYST')
  @ApiOperation({ summary: 'Get gene evidence summary, linked diseases, and pathways' })
  async getGene(@Param('symbol') symbol: string) {
    return this.kgService.getGene(symbol);
  }

  @Get('disease/:ontologyId')
  @Roles('CLINICIAN', 'ORG_ADMIN', 'PLATFORM_ADMIN', 'RESEARCHER', 'ANALYST')
  @ApiOperation({ summary: 'Get top genes and evidence scores for a disease' })
  async getDisease(@Param('ontologyId') ontologyId: string) {
    return this.kgService.getDisease(ontologyId);
  }

  @Post('search')
  @Roles('CLINICIAN', 'ORG_ADMIN', 'PLATFORM_ADMIN', 'RESEARCHER', 'ANALYST')
  @ApiOperation({ summary: 'Fuzzy search across genes, diseases, and pathways' })
  async search(@Body() dto: KGSearchDto) {
    return this.kgService.search(dto.query);
  }
}
