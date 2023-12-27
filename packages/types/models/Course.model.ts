import { Course } from '@prisma/client';
import { CourseCourseTypeModel } from './CourseCourseType.model';

export class CourseModel implements Course {
  code: string = null;
  name: string = null;
  description: string = null;
  creditHours: number = null;
  labCourseId: string = null;
  minCreditHours: number = null;
  courseCourseType?: CourseCourseTypeModel[] = [];
  createdAt: Date = null;
  updatedAt: Date = null;
}
