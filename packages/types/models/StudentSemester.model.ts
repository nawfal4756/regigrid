import { StudentSemester } from '@prisma/client';
import { StudentModel } from './Student.model';
import { SemesterModel } from './Semester.model';

export class StudentSemesterModel implements StudentSemester {
  id: number = null;
  studentRollNumber: string = null;
  student?: StudentModel = null;
  semesterId: number = null;
  semester: SemesterModel = null;
  sgpa: number = null;
  cgpa: number = null;
  creditHoursAttempted: number = null;
  creditHoursEarned: number = null;
  createdAt: Date = null;
  updatedAt: Date = null;
}
