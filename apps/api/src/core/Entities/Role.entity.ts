import { Roles } from '@prisma/client';

export class RoleEntity implements Roles {
  id: number = null;
  name: string = null;
  attendanceEditRights: boolean = null;
  timetableRights: boolean = null;
  teacherRecordEditRights: boolean = null;
  studentRecordEditRights: boolean = null;
  courseRegistrationRights: boolean = null;
  timetableRecordsRights: boolean = null;
  logViewRights: boolean = null;
  createdAt: Date;
  updatedAt: Date;
}
