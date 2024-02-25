import { CourseType } from './CourseType.model';
import { StudyPlan } from './StudyPlan.model';

export class StudyPlanElective {
  studyPlanId: number = null;
  studyPlan: StudyPlan = null;
  courseTypeId: number = null;
  courseType: CourseType = null;
  semesterNumber: number = null;
  createdAt: Date = null;
  updatedAt: Date = null;
}
