import { Course } from '@prisma/client';

export class CourseModel implements Course {
  code: string = null;
  name: string = null;
  description: string = null;
  creditHours: number = null;
  courseType: string = null;
  createdAt: Date = null;
  updatedAt: Date = null;
}
