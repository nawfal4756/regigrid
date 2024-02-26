import { ApiProperty } from '@nestjs/swagger';
import { Exclude } from 'class-transformer';
import { StudyPlanEntity } from './StudyPlan.entity';
import { CourseEntity } from './Course.entity';
import { StudyPlanCourse } from '@prisma/client';

export class StudyPlanCourseEntity implements StudyPlanCourse {
  @ApiProperty()
  studyPlanId: number = null;

  @ApiProperty()
  studyPlan?: StudyPlanEntity = null;

  @ApiProperty()
  courseId: string = null;

  @ApiProperty()
  course?: CourseEntity = null;

  @ApiProperty()
  semesterNumber: number = null;

  @Exclude()
  createdAt: Date = null;

  @Exclude()
  updatedAt: Date = null;

  constructor(partial: Partial<StudyPlanCourseEntity>) {
    Object.assign(this, partial);
  }
}
