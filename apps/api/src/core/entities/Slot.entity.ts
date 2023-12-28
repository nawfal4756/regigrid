import { ApiProperty } from '@nestjs/swagger';
import { Exclude } from 'class-transformer';
import { SlotModel } from 'types';
import { CampusEntity } from './Campus.entity';
import { DayEntity } from './Day.entity';

export class SlotEntity implements SlotModel {
  @ApiProperty()
  id: number = null;

  @ApiProperty()
  name: string = null;

  @ApiProperty()
  startTime: Date = null;

  @ApiProperty()
  endTime: Date = null;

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

  constructor(data: Partial<SlotModel> = {}) {
    Object.assign(this, data);
  }
}
