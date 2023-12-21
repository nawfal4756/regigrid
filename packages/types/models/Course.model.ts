import { Course } from '@prisma/client';
import { CourseType } from '../types';

export class CourseModel implements Course {
  code: string = null;
  name: string = null;
  description: string = null;
  creditHours: number = null;
  courseType: CourseType = null;
  labCourseId: string = null;
  minCreditHours: number = null;
  createdAt: Date = null;
  updatedAt: Date = null;
}
