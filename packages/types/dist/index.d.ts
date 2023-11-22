import { Roles, City, Campus, Admin, Batch, Course, Day, Domain, Slot, Student, Teacher, Venue } from '@prisma/client';

declare class RolesModel implements Roles {
    id: number;
    name: string;
    adminRights: boolean;
    attendanceEditRights: boolean;
    timetableRights: boolean;
    teacherRecordEditRights: boolean;
    studentRecordEditRights: boolean;
    courseRegistrationRights: boolean;
    timetableRecordsRights: boolean;
    logViewRights: boolean;
    createdAt: Date;
    updatedAt: Date;
}

declare class CityModel implements City {
    id: number;
    name: string;
    createdAt: Date;
    updatedAt: Date;
}

declare class CampusModel implements Campus {
    id: number;
    name: string;
    cityId: number;
    city: CityModel;
    createdAt: Date;
    updatedAt: Date;
}

declare class AdminModel implements Admin {
    email: string;
    name: string;
    profilePicture: string;
    roleId: number;
    role: RolesModel;
    campusId: number;
    campus: CampusModel;
    createdAt: Date;
    updatedAt: Date;
}

declare class BatchModel implements Batch {
    id: number;
    name: string;
    createdAt: Date;
    updatedAt: Date;
}

declare class CourseModel implements Course {
    code: string;
    name: string;
    description: string;
    creditHours: number;
    courseType: string;
    createdAt: Date;
    updatedAt: Date;
}

declare class DayModel implements Day {
    id: number;
    name: string;
    campusId: number;
    campus: CampusModel;
    createdAt: Date;
    updatedAt: Date;
}

declare class DomainModel implements Domain {
    shortForm: string;
    name: string;
    createdAt: Date;
    updatedAt: Date;
}

declare class SlotModel implements Slot {
    id: number;
    name: string;
    startTime: Date;
    endTime: Date;
    campusId: number;
    campus: CampusModel;
    dayId: number;
    day: DayModel;
    createdAt: Date;
    updatedAt: Date;
}

declare class StudentModel implements Student {
    rollNumber: string;
    name: string;
    email: string;
    batchId: number;
    profilePicture: string;
    cgpa: number;
    createdAt: Date;
    updatedAt: Date;
}

declare class TeacherModel implements Teacher {
    id: number;
    name: string;
    email: string;
    profilePicture: string;
    teacherRoom: string;
    campusId: number;
    deviceId: string;
    createdAt: Date;
    updatedAt: Date;
}

declare class VenueModel implements Venue {
    id: number;
    name: string;
    building: string;
    capacity: number;
    campusId: number;
    campus: CampusModel;
    createdAt: Date;
    updatedAt: Date;
}

declare enum AdminType {
    AdminRights = "adminRights",
    AttendanceEdit = "attendanceEditRights",
    TimetableRights = "timetableRights",
    TeacherRecordEditRights = "teacherRecordEditRights",
    StudentRecordEditRights = "studentRecordEditRights",
    CourseRegistrationRights = "courseRegistrationRights",
    TimetableRecordRights = "timetableRecordsRights",
    LogViewRights = "logViewRights"
}

declare enum UserType {
    Student = "STUDENT",
    Teacher = "TEACHER",
    Admin = "ADMIN"
}

export { AdminModel, AdminType, BatchModel, CampusModel, CityModel, CourseModel, DayModel, DomainModel, RolesModel, SlotModel, StudentModel, TeacherModel, UserType, VenueModel };
