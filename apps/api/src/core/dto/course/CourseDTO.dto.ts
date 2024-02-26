import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsNotEmpty, IsNumber, IsString } from 'class-validator';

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
  labCourseId: string = null;

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  minCreditHours: number = null;

  @ApiProperty()
  @IsArray()
  @IsNumber({}, { each: true })
  @IsNotEmpty()
  courseTypeIds: number[] = null;

  @ApiProperty()
  @IsArray()
  @IsString({ each: true })
  @IsNotEmpty()
  preReqIds: string[] = null;
}
