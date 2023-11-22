import { ApiProperty } from '@nestjs/swagger';
import { Exclude } from 'class-transformer';
import { CourseModel } from 'types';

export class CourseEntity implements CourseModel {
  @ApiProperty()
  code: string = null;

  @ApiProperty()
  name: string = null;

  @ApiProperty()
  description: string = null;

  @ApiProperty()
  creditHours: number = null;

  @ApiProperty()
  courseType: string = null;

  @Exclude()
  createdAt: Date = null;

  @Exclude()
  updatedAt: Date = null;

  constructor(partial: Partial<CourseEntity>) {
    Object.assign(this, partial);
  }
}
