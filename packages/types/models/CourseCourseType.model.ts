import { CourseCourseType } from '@prisma/client';
import { CourseModel } from './Course.model';
import { CourseTypeModel } from './CourseType.model';

export class CourseCourseTypeModel implements CourseCourseType {
  courseId: string = null;
  course?: CourseModel = null;
  courseTypeId: number = null;
  courseType?: CourseTypeModel = null;
  createdAt: Date = null;
  updatedAt: Date = null;
}
