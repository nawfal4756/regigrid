import { ApiProperty } from '@nestjs/swagger';
import { Section } from '@prisma/client';
import { Exclude } from 'class-transformer';
import { CourseSemesterEntity } from './CourseSemester.entity';
import { TeacherEntity } from './Teacher.entity';

export class SectionEntity implements Section {
  @ApiProperty()
  id: number = null;

  @ApiProperty()
  name: string = null;

  @ApiProperty()
  courseSemesterId: number = null;

  @ApiProperty()
  courseSemester: CourseSemesterEntity = null;

  @ApiProperty()
  teacherEmail: string;

  @ApiProperty()
  teacher: TeacherEntity = null;

  @ApiProperty()
  strength: number = null;

  @ApiProperty()
  availableSeats: number = null;

  @Exclude()
  createdAt: Date = null;

  @Exclude()
  updatedAt: Date = null;

  constructor(partial: Partial<SectionEntity>) {
    Object.assign(this, partial);
  }
}
