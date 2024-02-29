import { ApiProperty } from '@nestjs/swagger';
import { PeerToPeerCourseExchange } from '@prisma/client';
import { Exclude } from 'class-transformer';

export class CourseExchangeEntity implements PeerToPeerCourseExchange {
  @ApiProperty()
  id: number = null;

  @ApiProperty()
  studentGivingRollNumber: string = null;

  @ApiProperty()
  studentTakingRollNumber: string = null;

  @ApiProperty()
  givingCourseCode: string = null;

  @ApiProperty()
  takingCourseCode: string = null;

  @ApiProperty()
  key: string = null;

  @ApiProperty()
  exchangeStatus: boolean = null;

  @Exclude()
  createdAt: Date = null;

  @Exclude()
  updatedAt: Date = null;

  constructor(partial: Partial<CourseExchangeEntity>) {
    Object.assign(this, partial);
  }
}
