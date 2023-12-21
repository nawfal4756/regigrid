import { CourseSemester } from '@prisma/client';
import { CourseModel } from './Course.model';
import { SemesterModel } from './Semester.model';
import { CampusModel } from './Campus.model';

export class CourseSemesterModel implements CourseSemester {
  courseId: string = null;
  course?: CourseModel = null;
  semesterId: number = null;
  semester?: SemesterModel = null;
  campusId: number = null;
  campus?: CampusModel = null;
  createdAt: Date = null;
  updatedAt: Date = null;
}
