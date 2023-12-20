import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class StudyPlanCourseDTO {
  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  studyPlanId: number = null;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  courseId: string = null;

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  semesterNumber: number = null;
}
