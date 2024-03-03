import { ApiProperty } from '@nestjs/swagger';
import {
  IsArray,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';

export class CourseAddDTO {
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
  @IsOptional()
  labCourseId: string = null;

  @ApiProperty()
  @IsNumber()
  @IsOptional()
  minCreditHours: number = null;

  @ApiProperty()
  @IsArray()
  @IsNumber({}, { each: true })
  @IsNotEmpty()
  courseTypeIds: number[] = null;

  @ApiProperty()
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  preReqIds: string[] = null;
}
