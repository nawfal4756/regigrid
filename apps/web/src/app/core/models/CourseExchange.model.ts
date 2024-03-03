import { Course } from './Course.model';

export class CourseExchange {
  id: number = null;
  studentGivingRollNumber: string = null;
  studentTakingRollNumber: string = null;
  givingCourseCode: string = null;
  givingCourse: Course = null;
  takingCourseCode: string = null;
  takingCourse: Course = null;
  key: string = null;
  exchangeStatus: boolean = null;
  createdAt: Date = null;
  updatedAt: Date = null;
}
