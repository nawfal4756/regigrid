import { CourseCourseType } from './CourseCourseType.model';

export class Course {
  code: string = null;
  name: string = null;
  description: string = null;
  creditHours: number = null;
  labCourseId: string = null;
  minCreditHours: number = null;
  courseCourseType?: CourseCourseType[] = [];
  createdAt: Date = null;
  updatedAt: Date = null;
}
