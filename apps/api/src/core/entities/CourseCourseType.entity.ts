import { CourseEntity } from './Course.entity';
import { CourseTypeEntity } from './CourseType.entity';
import { ApiProperty } from '@nestjs/swagger';
import { Exclude } from 'class-transformer';
import { CourseCourseType } from '@prisma/client';

export class CourseCourseTypeEntity implements CourseCourseType {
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
