
import { CourseCourseType } from './CourseCourseType.model';
import { PreRequisite } from './PreRequisite.model';

export class Course {
  code: string = null;
  name: string = null;
  description: string = null;
  creditHours: number = null;
  labCourseId: string = null;
  minCreditHours: number = null;
  courseCourseType?: CourseCourseType[] = [];
  preRequisite?: PreRequisite[] = [];
  createdAt: Date = null;
  updatedAt: Date = null;
  isCourse: CourseCourseType;
}
