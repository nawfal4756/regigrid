import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber } from 'class-validator';

export class StudyPlanElectiveDTO {
  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  studyPlanId: number = null;

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  courseTypeId: number = null;

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  semesterNumber: number = null;
}
