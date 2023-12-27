import { StudentSemesterCourses } from '@prisma/client';
import { StudentSemesterModel } from './StudentSemester.model';
import { CourseModel } from './Course.model';

export class StudentSemesterCoursesModel implements StudentSemesterCourses {
  id: number = null;
  studentSemesterId: number = null;
  studentSemester?: StudentSemesterModel = null;
  courseCode: string = null;
  course?: CourseModel = null;
  grade: string = null;
  gpa: number = null;
  createdAt: Date = null;
  updatedAt: Date = null;
}
