import { StudyPlanElective } from '@prisma/client';
import { StudyPlanModel } from './StudyPlan.model';
import { CourseTypeModel } from './CourseType.model';

export class StudyPlanElectiveModel implements StudyPlanElective {
  studyPlanId: number = null;
  studyPlan?: StudyPlanModel = null;
  courseTypeId: number = null;
  courseType?: CourseTypeModel = null;
  semesterNumber: number = null;
  createdAt: Date = null;
  updatedAt: Date = null;
}
