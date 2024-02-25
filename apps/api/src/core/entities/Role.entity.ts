import { ApiProperty } from '@nestjs/swagger';
import { Roles } from '@prisma/client';
import { Exclude } from 'class-transformer';

export class RoleEntity implements Roles {
  @ApiProperty()
  id: number = null;

  @ApiProperty()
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

  @Exclude()
  createdAt: Date = new Date();

  @Exclude()
  updatedAt: Date = null;

  constructor(partial: Partial<RoleEntity>) {
    Object.assign(this, partial);
  }
}
