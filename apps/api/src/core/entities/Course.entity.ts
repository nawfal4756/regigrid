import { ApiProperty } from '@nestjs/swagger';
import { Exclude } from 'class-transformer';
import { CourseCourseTypeEntity } from './CourseCourseType.entity';
import { Course } from '@prisma/client';

export class CourseEntity implements Course {
  @ApiProperty()
  code: string = null;

  @ApiProperty()
  name: string = null;

  @ApiProperty()
  description: string = null;

  @ApiProperty()
  creditHours: number = null;

  @ApiProperty()
  labCourseId: string = null;

  @ApiProperty()
  minCreditHours: number = null;

  @ApiProperty()
  courseCourseType?: CourseCourseTypeEntity[] = [];

  @Exclude()
  createdAt: Date = null;

  @Exclude()
  updatedAt: Date = null;

  constructor(partial: Partial<CourseEntity>) {
    Object.assign(this, partial);
  }
}
