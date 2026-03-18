import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsOptional, IsObject } from 'class-validator';

export class SearchPatientDto {
  @ApiProperty({ example: '123456789' })
  @IsString()
  @IsNotEmpty()
  mrn!: string;

  @ApiProperty({ example: '1980-01-15' })
  @IsString()
  @IsNotEmpty()
  dob!: string;
}

export class CreateCohortDto {
  @ApiProperty({ example: 'High Risk CVD' })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiProperty({ example: { ageMin: 40, riskScoreMin: 0.2 } })
  @IsObject()
  criteriaJson!: Record<string, any>;
}
