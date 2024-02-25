import { ApiProperty } from '@nestjs/swagger';
import { CourseType } from '@prisma/client';
import { Exclude } from 'class-transformer';

export class CourseTypeEntity implements CourseType {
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
