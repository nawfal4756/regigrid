import { Campus } from './Campus.model';
import { Course } from './Course.model';
import { Domain } from './Domain.model';
import { Semester } from './Semester.model';

export class CourseSemester {
  id: number = null;
  courseId: string = null;
  course: Course = null;
  semesterId: number = null;
  semester: Semester = null;
  campusId: number = null;
  campus: Campus = null;
  domainId: string = null;
  domain: Domain = null;
  registered: boolean = null;
  available: boolean = null;
  createdAt: Date = null;
  updatedAt: Date = null;
}
