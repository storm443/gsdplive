import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsArray, IsOptional, IsNumber, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

export class InterventionInput {
  @ApiProperty({ example: 'uuid-intervention-id' })
  @IsString()
  @IsNotEmpty()
  id!: string;

  @ApiProperty({ example: 40, required: false })
  @IsOptional()
  @IsNumber()
  dose?: number;

  @ApiProperty({ example: 'high', required: false })
  @IsOptional()
  @IsString()
  intensity?: string;
}

export class RunSimulationDto {
  @ApiProperty({ example: 'uuid-patient-id' })
  @IsString()
  @IsNotEmpty()
  patientId!: string;

  @ApiProperty({ example: 'uuid-inference-id' })
  @IsString()
  @IsNotEmpty()
  baselineInferenceId!: string;

  @ApiProperty({ example: 'Statin + BP Control' })
  @IsString()
  @IsNotEmpty()
  scenarioName!: string;

  @ApiProperty({ type: [InterventionInput] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => InterventionInput)
  interventions!: InterventionInput[];
}
