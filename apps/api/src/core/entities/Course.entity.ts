import { ApiProperty } from '@nestjs/swagger';
import { Exclude } from 'class-transformer';
import { CourseCourseTypeEntity } from './CourseCourseType.entity';
import { Course } from '@prisma/client';
import { AutoMap } from '@automapper/classes';

export class CourseEntity implements Course {
  @ApiProperty()
  @AutoMap()
  code: string = null;

  @ApiProperty()
  @AutoMap()
  name: string = null;

  @ApiProperty()
  @AutoMap()
  description: string = null;

  @ApiProperty()
  @AutoMap()
  creditHours: number = null;

  @ApiProperty()
  @AutoMap()
  labCourseId: string = null;

  @ApiProperty()
  @AutoMap()
  minCreditHours: number = null;

  @ApiProperty()
  @AutoMap()
  courseCourseType?: CourseCourseTypeEntity[] = [];

  @Exclude()
  createdAt: Date = null;

  @Exclude()
  updatedAt: Date = null;

  constructor(partial: Partial<CourseEntity>) {
    Object.assign(this, partial);
  }
}
