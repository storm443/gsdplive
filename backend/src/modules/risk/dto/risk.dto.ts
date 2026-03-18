import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsOptional, IsNumber } from 'class-validator';

export class InferRiskDto {
  @ApiProperty({ example: 'uuid-patient-id' })
  @IsString()
  @IsNotEmpty()
  patientId!: string;

  @ApiProperty({ example: 'ascvd_v1' })
  @IsString()
  @IsNotEmpty()
  model!: string;

  @ApiProperty({ example: 3650 })
  @IsNumber()
  horizonDays!: number;

  @ApiProperty({ example: '2024-06-01T00:00:00Z', required: false })
  @IsOptional()
  @IsString()
  asOfTime?: string;
}
