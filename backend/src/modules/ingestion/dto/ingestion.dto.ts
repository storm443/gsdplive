import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsArray, IsOptional, IsEnum } from 'class-validator';

export class FhirConnectDto {
  @ApiProperty({ example: 'epic', enum: ['epic', 'cerner', 'hapi', 'other'] })
  @IsString()
  @IsNotEmpty()
  vendor!: string;

  @ApiProperty({ example: 'https://fhir.example.com/api/FHIR/R4' })
  @IsString()
  @IsNotEmpty()
  baseUrl!: string;

  @ApiProperty({ example: 'client-id-123' })
  @IsString()
  @IsNotEmpty()
  clientId!: string;

  @ApiProperty({ example: 'vault://secrets/fhir/epic-secret' })
  @IsString()
  @IsNotEmpty()
  secretRef!: string;

  @ApiProperty({ example: ['patient/*.read', 'observation/*.read'] })
  @IsArray()
  @IsString({ each: true })
  scopes!: string[];
}

export class FhirPullDto {
  @ApiProperty({ example: 'uuid-patient-id' })
  @IsString()
  @IsNotEmpty()
  patientId!: string;

  @ApiProperty({ example: ['Observation', 'Condition', 'MedicationRequest'] })
  @IsArray()
  @IsString({ each: true })
  resourceTypes!: string[];

  @ApiProperty({ example: '2024-01-01T00:00:00Z', required: false })
  @IsOptional()
  @IsString()
  since?: string;
}
