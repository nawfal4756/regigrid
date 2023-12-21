import { ApiProperty } from '@nestjs/swagger';
import { DayModel } from 'types';
import { CampusEntity } from './Campus.entity';

export class DayEntity implements DayModel {
  @ApiProperty()
  id: number = null;

  @ApiProperty()
  name: string = null;

  @ApiProperty()
  campusId: number = null;

  @ApiProperty()
  campus?: CampusEntity = null;

  @ApiProperty()
  createdAt: Date = null;

  @ApiProperty()
  updatedAt: Date = null;

  constructor(partial: Partial<DayEntity>) {
    Object.assign(this, partial);
  }
}
