import { ApiProperty } from '@nestjs/swagger';
import { Exclude } from 'class-transformer';
import { CourseTypeModel, StudyPlanElectiveModel, StudyPlanModel } from 'types';

export class StudyPlanElectiveEntity implements StudyPlanElectiveModel {
  @ApiProperty()
  studyPlanId: number = null;

  @ApiProperty()
  studyPlan?: StudyPlanModel = null;

  @ApiProperty()
  courseTypeId: number = null;

  @ApiProperty()
  courseType?: CourseTypeModel = null;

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
