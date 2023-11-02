import { ApiProperty } from '@nestjs/swagger';
import { Roles } from '@prisma/client';

export class RoleEntity implements Roles {
  id: number = null;
  @ApiProperty({ required: true })
  name: string = null;
  @ApiProperty()
  adminRights: boolean = null;
  @ApiProperty()
  attendanceEditRights: boolean = null;
  @ApiProperty()
  timetableRights: boolean = null;
  @ApiProperty()
  teacherRecordEditRights: boolean = null;
  @ApiProperty()
  studentRecordEditRights: boolean = null;
  @ApiProperty()
  courseRegistrationRights: boolean = null;
  @ApiProperty()
  timetableRecordsRights: boolean = null;
  @ApiProperty()
  logViewRights: boolean = null;
  createdAt: Date;
  updatedAt: Date;
}
