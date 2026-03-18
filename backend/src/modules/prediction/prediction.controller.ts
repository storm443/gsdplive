import { Controller, Post, Body, Get, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBody } from '@nestjs/swagger';
import { PredictionService } from './prediction.service';
import { PredictionDto } from './dto/prediction.dto';

@ApiTags('Prediction')
@Controller('prediction')
export class PredictionController {
  constructor(private readonly predictionService: PredictionService) {}

  @Post()
  @ApiOperation({ summary: 'Run ML prediction' })
  @ApiBody({ type: PredictionDto })
  async predict(@Body() body: PredictionDto) {
    const { model, inputs } = body;
    console.log(`[PredictionController] predict call for model: ${model}`);
    return this.predictionService.predict(model, inputs);
  }

  @Get('schema/:model')
  async getSchema(@Param('model') model: string) {
    console.log(`[PredictionController] getSchema call for model: ${model}`);
    return this.predictionService.getSchema(model);
  }
}