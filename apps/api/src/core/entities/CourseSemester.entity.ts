import { ApiProperty } from '@nestjs/swagger';
import { Exclude } from 'class-transformer';
import { CourseEntity } from './Course.entity';
import { SemesterEntity } from './Semester.entity';
import { CampusEntity } from './Campus.entity';
import { DomainEntity } from './Domain.entity';
import { CourseSemester } from '@prisma/client';

export class CourseSemesterEntity implements CourseSemester {
  @ApiProperty()
  id: number = null;

  @ApiProperty()
  courseId: string = null;

  @ApiProperty()
  course?: CourseEntity = null;

  @ApiProperty()
  semesterId: number = null;

  @ApiProperty()
  semester?: SemesterEntity = null;

  @ApiProperty()
  campusId: number = null;

  @ApiProperty()
  campus?: CampusEntity = null;

  @ApiProperty()
  domainId: string = null;

  @ApiProperty()
  domain?: DomainEntity = null;

  @Exclude()
  createdAt: Date = null;

  @Exclude()
  updatedAt: Date = null;

  constructor(partial: Partial<CourseSemesterEntity>) {
    Object.assign(this, partial);
  }
}
