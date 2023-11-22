import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsNumber } from 'class-validator';

export class TeacherDTO {
  @ApiProperty()
  @IsEmail()
  @IsNotEmpty()
  email: string = null;

  @ApiProperty()
  @IsEmail()
  @IsNotEmpty()
  name: string = null;

  @ApiProperty()
  @IsEmail()
  @IsNotEmpty()
  teacherRoom: string = null;

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  campusId: number = null;
}
