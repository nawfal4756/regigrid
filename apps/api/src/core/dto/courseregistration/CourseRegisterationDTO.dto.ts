import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CourseRegisterationDTO {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  courseCode: string;
}
