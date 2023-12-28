import { ApiProperty } from '@nestjs/swagger';
import { Exclude } from 'class-transformer';
import { StudyPlanCourseModel } from 'types';
import { StudyPlanEntity } from './StudyPlan.entity';
import { CourseEntity } from './Course.entity';

export class StudyPlanCourseEntity implements StudyPlanCourseModel {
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
