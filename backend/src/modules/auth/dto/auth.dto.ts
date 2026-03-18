import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class LoginDto {
  @ApiProperty({ example: 'admin@gsdp.io' })
  @IsEmail()
  email!: string;

  @ApiProperty({ example: 'password123' })
  @IsString()
  @IsNotEmpty()
  @MinLength(6)
  password!: string;
}

export class RegisterDto {
  @ApiProperty({ example: 'admin@gsdp.io' })
  @IsEmail()
  email!: string;

  @ApiProperty({ example: 'Admin User' })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiProperty({ example: 'password123' })
  @IsString()
  @MinLength(8)
  password!: string;
}

export class CreateOrgDto {
  @ApiProperty({ example: 'Phoenix Labs' })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiProperty({ example: 'phoenix-labs' })
  @IsString()
  @IsNotEmpty()
  slug!: string;
}

export class InviteUserDto {
  @ApiProperty({ example: 'clinician@hospital.org' })
  @IsEmail()
  email!: string;

  @ApiProperty({ example: 'Dr. Smith' })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiProperty({ example: 'CLINICIAN', enum: ['PLATFORM_ADMIN', 'ORG_ADMIN', 'CLINICIAN', 'RESEARCHER', 'ANALYST', 'VIEWER'] })
  @IsString()
  @IsNotEmpty()
  role!: string;

  @ApiProperty({ example: 'tempPassword123' })
  @IsString()
  @MinLength(8)
  password!: string;
}
