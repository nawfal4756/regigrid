import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsBoolean } from 'class-validator';

export class RoleDTO {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  name: string = null;

  @ApiProperty()
  @IsBoolean()
  @IsNotEmpty()
  adminRights: boolean = null;

  @ApiProperty()
  @IsBoolean()
  @IsNotEmpty()
  attendanceEditRights: boolean = null;

  @ApiProperty()
  @IsBoolean()
  @IsNotEmpty()
  timetableRights: boolean = null;

  @ApiProperty()
  @IsBoolean()
  @IsNotEmpty()
  teacherRecordEditRights: boolean = null;

  @ApiProperty()
  @IsBoolean()
  @IsNotEmpty()
  studentRecordEditRights: boolean = null;

  @ApiProperty()
  @IsBoolean()
  @IsNotEmpty()
  courseRegistrationRights: boolean = null;

  @ApiProperty()
  @IsBoolean()
  @IsNotEmpty()
  timetableRecordsRights: boolean = null;

  @ApiProperty()
  @IsBoolean()
  @IsNotEmpty()
  logViewRights: boolean = null;
}
