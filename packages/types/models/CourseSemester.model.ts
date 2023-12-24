import { CourseSemester } from '@prisma/client';
import { CourseModel } from './Course.model';
import { SemesterModel } from './Semester.model';
import { CampusModel } from './Campus.model';
import { DomainModel } from './Domain.model';

export class CourseSemesterModel implements CourseSemester {
  courseId: string = null;
  course?: CourseModel = null;
  semesterId: number = null;
  semester?: SemesterModel = null;
  campusId: number = null;
  campus?: CampusModel = null;
  domainId: string = null;
  domain?: DomainModel = null;
  createdAt: Date = null;
  updatedAt: Date = null;
}
