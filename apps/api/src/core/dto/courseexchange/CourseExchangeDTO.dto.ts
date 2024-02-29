import { ApiProperty } from '@nestjs/swagger';

export class CourseExchangeDTO {
  @ApiProperty()
  studentGivingRollNumber: string = null;

  @ApiProperty()
  studentTakingRollNumber: string = null;

  @ApiProperty()
  givingCourseCode: string = null;

  @ApiProperty()
  takingCourseCode: string = null;

  @ApiProperty()
  key: string = null;

  constructor(data: Partial<CourseExchangeDTO>) {
    Object.assign(this, data);
  }
}
