import { ApiProperty } from '@nestjs/swagger';
import { Exclude } from 'class-transformer';
import { CourseTypeModel } from 'types';

export class CourseTypeEntity implements CourseTypeModel {
  @ApiProperty()
  id: number;

  @ApiProperty()
  name: string;

  @Exclude()
  createdAt: Date;

  @Exclude()
  updatedAt: Date;

  constructor(partial: Partial<CourseTypeEntity>) {
    Object.assign(this, partial);
  }
}
