import { ApiProperty } from '@nestjs/swagger';
import { Teacher } from '@prisma/client';
import { Exclude } from 'class-transformer';

export class TeacherEntity implements Teacher {
  @ApiProperty()
  email: string = null;

  @ApiProperty()
  name: string = null;

  @ApiProperty()
  profilePicture: string = null;

  @ApiProperty()
  teacherRoom: string = null;

  @ApiProperty()
  campusId: number = null;

  @Exclude()
  createdAt: Date = null;

  @Exclude()
  updatedAt: Date = null;

  constructor(partial: Partial<TeacherEntity>) {
    Object.assign(this, partial);
  }
}
