import { ApiProperty } from '@nestjs/swagger';
import { Exclude } from 'class-transformer';
import { CourseType } from 'types';
import { CourseModel } from 'types';

export class CourseEntity implements CourseModel {
  @ApiProperty()
  code: string = null;

  @ApiProperty()
  name: string = null;

  @ApiProperty()
  description: string = null;

  @ApiProperty()
  creditHours: number = null;

  @ApiProperty()
  courseType: CourseType = null;

  @ApiProperty()
  labCourseId: string = null;

  @ApiProperty()
  minCreditHours: number = null;

  @Exclude()
  createdAt: Date = null;

  @Exclude()
  updatedAt: Date = null;

  constructor(partial: Partial<CourseEntity>) {
    Object.assign(this, partial);
  }
}
