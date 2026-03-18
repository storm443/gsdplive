import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsObject } from 'class-validator';

export class PredictionDto {

  @ApiProperty()
  @IsString()
  model!: string;

  @ApiProperty({ type: Object })
  @IsObject()
  inputs!: Record<string, any>;

}