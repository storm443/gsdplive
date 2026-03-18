import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsOptional } from 'class-validator';

export class GenerateReportDto {
  @ApiProperty({ example: 'uuid-patient-id' })
  @IsString()
  @IsNotEmpty()
  patientId!: string;

  @ApiProperty({ example: 'uuid-inference-id' })
  @IsString()
  @IsNotEmpty()
  inferenceId!: string;

  @ApiProperty({ example: 'uuid-simulation-id', required: false })
  @IsOptional()
  @IsString()
  simulationId?: string;

  @ApiProperty({ example: 'clinical_v1' })
  @IsString()
  @IsNotEmpty()
  template!: string;
}
