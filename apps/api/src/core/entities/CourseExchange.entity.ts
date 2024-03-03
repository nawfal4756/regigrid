import { ApiProperty } from '@nestjs/swagger';
import { PeerToPeerCourseExchange } from '@prisma/client';
import { Exclude } from 'class-transformer';
import { CourseEntity } from './Course.entity';
import { AutoMap } from '@automapper/classes';

export class CourseExchangeEntity implements PeerToPeerCourseExchange {
  @ApiProperty()
  @AutoMap()
  id: number = null;

  @ApiProperty()
  @AutoMap()
  studentGivingRollNumber: string = null;

  @ApiProperty()
  @AutoMap()
  studentTakingRollNumber: string = null;

  @ApiProperty()
  @AutoMap()
  givingCourseCode: string = null;

  @ApiProperty()
  @AutoMap()
  givingCourse: CourseEntity = null;

  @ApiProperty()
  @AutoMap()
  takingCourseCode: string = null;

  @ApiProperty()
  @AutoMap()
  takingCourse: CourseEntity = null;

  @ApiProperty()
  @AutoMap()
  key: string = null;

  @ApiProperty()
  @AutoMap()
  exchangeStatus: boolean = null;

  @Exclude()
  createdAt: Date = null;

  @Exclude()
  updatedAt: Date = null;

  constructor(partial: Partial<CourseExchangeEntity>) {
    Object.assign(this, partial);
  }
}
