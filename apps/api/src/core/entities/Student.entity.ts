import { ApiProperty } from '@nestjs/swagger';
import { Exclude } from 'class-transformer';
import { StudentModel } from 'types';

export class StudentEntity implements StudentModel {
  @ApiProperty()
  rollNumber: string = null;

  @ApiProperty()
  name: string = null;

  @ApiProperty()
  email: string = null;

  @ApiProperty()
  batchId: number = null;

  @ApiProperty()
  profilePicture: string = null;

  @ApiProperty()
  cgpa: number = null;

  @Exclude()
  createdAt: Date = null;

  @Exclude()
  updatedAt: Date = null;

  constructor(partial: Partial<StudentEntity>) {
    Object.assign(this, partial);
  }
}
