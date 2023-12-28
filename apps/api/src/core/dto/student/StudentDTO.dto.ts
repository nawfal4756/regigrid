import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class StudentDTO {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  rollNumber: string = null;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  name: string = null;

  @ApiProperty()
  @IsEmail()
  @IsNotEmpty()
  email: string = null;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  batchId: number = null;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  domainShortForm: string = null;

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  campusId: number = null;
}
