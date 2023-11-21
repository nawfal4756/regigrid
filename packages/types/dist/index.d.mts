import { Roles, Campus, Admin, Student, Teacher } from '@prisma/client';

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

declare class CampusModel implements Campus {
    id: number;
    name: string;
    city: string;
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

export { AdminModel, AdminType, CampusModel, RolesModel, StudentModel, TeacherModel, UserType };
