import { ApiProperty } from '@nestjs/swagger';
import { Exclude } from 'class-transformer';
import { CampusEntity } from './Campus.entity';
import { DomainEntity } from './Domain.entity';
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
  campusId: number = null;

  @ApiProperty()
  campus?: CampusEntity = null;

  @ApiProperty()
  domainShortForm: string = null;

  @ApiProperty()
  domain?: DomainEntity = null;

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
