import { StudyPlanCourse } from '@prisma/client';
import { StudyPlanModel } from './StudyPlan.model';
import { CourseModel } from './Course.model';

export class StudyPlanCourseModel implements StudyPlanCourse {
  studyPlanId: number = null;
  studyPlan?: StudyPlanModel = null;
  courseId: string = null;
  course?: CourseModel = null;
  semesterNumber: number = null;
  createdAt: Date = null;
  updatedAt: Date = null;
}
