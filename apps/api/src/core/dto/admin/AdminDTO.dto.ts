import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsEmail, IsNumber } from 'class-validator';

export class AdminDTO {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  name: string = null;
  @ApiProperty()
  @IsEmail()
  @IsNotEmpty()
  email: string = null;
  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  roleId: number = null;
  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  campusId: number = null;
}
