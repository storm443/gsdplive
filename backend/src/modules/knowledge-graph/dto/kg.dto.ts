import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty } from 'class-validator';

export class KGSearchDto {
  @ApiProperty({ example: 'BRCA1' })
  @IsString()
  @IsNotEmpty()
  query!: string;
}
