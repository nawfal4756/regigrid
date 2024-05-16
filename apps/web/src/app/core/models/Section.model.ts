import { CourseSemester } from "./CourseSemester.model";
import { Semester } from "./Semester.model";
import { Teacher } from "./Teacher.model";

export class Section {
    id: number = null;
    name: string = null;
    courseSemesterId: number = null;
    courseSemester: CourseSemester = null;
    teacherEmail: string = null;
    strength: number = null;
    availableSeats: number = null;
    teacher: Teacher = null;
    createdAt: Date = null;
    updatedAt: Date = null;
  }
  