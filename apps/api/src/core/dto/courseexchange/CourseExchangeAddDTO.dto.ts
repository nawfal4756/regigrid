import { ApiProperty } from '@nestjs/swagger';

export class CourseExchangeAddDTO {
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

  constructor(data: Partial<CourseExchangeAddDTO>) {
    Object.assign(this, data);
  }
}
