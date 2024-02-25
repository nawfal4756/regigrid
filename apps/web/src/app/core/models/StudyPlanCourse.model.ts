import { Course } from './Course.model';
import { StudyPlan } from './StudyPlan.model';

export class StudyPlanCourse {
  studyPlanId: number = null;
  studyPlan: StudyPlan = null;
  courseId: string = null;
  course: Course = null;
  semesterNumber: number = null;
  createdAt: Date = null;
  updatedAt: Date = null;
}
