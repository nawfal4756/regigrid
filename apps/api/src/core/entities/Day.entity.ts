import { ApiProperty } from '@nestjs/swagger';
import { CampusModel, DayModel } from 'types';

export class DayEntity implements DayModel {
  @ApiProperty()
  id: number = null;

  @ApiProperty()
  name: string = null;

  @ApiProperty()
  campusId: number = null;

  @ApiProperty()
  campus: CampusModel = null;

  @ApiProperty()
  createdAt: Date = null;

  @ApiProperty()
  updatedAt: Date = null;

  constructor(partial: Partial<DayEntity>) {
    Object.assign(this, partial);
  }
}
