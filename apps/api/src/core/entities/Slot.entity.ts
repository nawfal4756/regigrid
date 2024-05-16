import { ApiProperty } from '@nestjs/swagger';
import { Exclude } from 'class-transformer';
import { CampusEntity } from './Campus.entity';
import { DayEntity } from './Day.entity';
import { Slot } from '@prisma/client';

export class SlotEntity implements Slot {
  @ApiProperty()
  id: number = null;

  @ApiProperty()
  name: string = null;

  @ApiProperty()
  startTime: string = null;

  @ApiProperty()
  endTime: string = null;

  @ApiProperty()
  campusId: number = null;

  @ApiProperty()
  campus?: CampusEntity = null;

  @ApiProperty()
  dayId: number = null;

  @ApiProperty()
  day?: DayEntity = null;

  @Exclude()
  createdAt: Date = null;

  @Exclude()
  updatedAt: Date = null;

  constructor(data: Partial<SlotEntity> = {}) {
    Object.assign(this, data);
  }
}
