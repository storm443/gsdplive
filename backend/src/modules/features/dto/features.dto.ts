import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsOptional } from 'class-validator';

export class ComputeFeaturesDto {
  @ApiProperty({ example: 'uuid-patient-id' })
  @IsString()
  @IsNotEmpty()
  patientId!: string;

  @ApiProperty({ example: '2024-06-01T00:00:00Z', required: false })
  @IsOptional()
  @IsString()
  asOfTime?: string;
}
