import { ApiProperty } from '@nestjs/swagger';
import { Exclude } from 'class-transformer';
import { DayModel } from 'types';
import { CampusModel, SlotModel } from 'types';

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
  campus: CampusModel = null;

  @ApiProperty()
  dayId: number = null;

  @ApiProperty()
  day: DayModel = null;

  @Exclude()
  createdAt: Date = null;

  @Exclude()
  updatedAt: Date = null;

  constructor(data: Partial<SlotModel> = {}) {
    Object.assign(this, data);
  }
}
