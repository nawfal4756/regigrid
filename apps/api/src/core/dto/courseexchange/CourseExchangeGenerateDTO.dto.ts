import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CourseExchangeGenerateDTO {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  studentTakingRollNumber: string = null;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  givingCourseCode: string = null;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  takingCourseCode: string = null;
}
