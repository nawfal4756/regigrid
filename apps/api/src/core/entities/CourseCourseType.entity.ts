import { CourseCourseTypeModel } from 'types';
import { CourseEntity } from './Course.entity';
import { CourseTypeEntity } from './CourseType.entity';
import { ApiProperty } from '@nestjs/swagger';
import { Exclude } from 'class-transformer';

export class CourseCourseTypeEntity implements CourseCourseTypeModel {
  @ApiProperty()
  courseId: string = null;

  @ApiProperty()
  course?: CourseEntity = null;

  @ApiProperty()
  courseTypeId: number = null;

  @ApiProperty()
  courseType?: CourseTypeEntity = null;

  @Exclude()
  createdAt: Date = null;

  @Exclude()
  updatedAt: Date = null;

  constructor(partial: Partial<CourseCourseTypeEntity>) {
    Object.assign(this, partial);
  }
}
