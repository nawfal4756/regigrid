import { Roles } from '@prisma/client';

export class RolesModel implements Roles {
  id: number = null;
  name: string = null;
  adminRights: boolean = null;
  attendanceEditRights: boolean = null;
  timetableRights: boolean = null;
  teacherRecordEditRights: boolean = null;
  studentRecordEditRights: boolean = null;
  courseRegistrationRights: boolean = null;
  timetableRecordsRights: boolean = null;
  logViewRights: boolean = null;
  createdAt: Date = null;
  updatedAt: Date = null;
}
