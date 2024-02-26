import { ApiProperty } from '@nestjs/swagger';
import { StudyPlanElective } from '@prisma/client';
import { Exclude } from 'class-transformer';
import { StudyPlanEntity } from './StudyPlan.entity';
import { CourseTypeEntity } from './CourseType.entity';

export class StudyPlanElectiveEntity implements StudyPlanElective {
  @ApiProperty()
  studyPlanId: number = null;

  @ApiProperty()
  studyPlan?: StudyPlanEntity = null;

  @ApiProperty()
  courseTypeId: number = null;

  @ApiProperty()
  courseType?: CourseTypeEntity = null;

  @ApiProperty()
  semesterNumber: number = null;

  @Exclude()
  createdAt: Date = null;

  @Exclude()
  updatedAt: Date = null;

  constructor(partial: Partial<StudyPlanElectiveEntity>) {
    Object.assign(this, partial);
  }
}
