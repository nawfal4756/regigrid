import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CourseDTO {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  code: string = null;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  name: string = null;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  description: string = null;

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  creditHours: number = null;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  courseType: string = null;
}
