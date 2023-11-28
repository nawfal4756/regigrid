import { ApiProperty } from '@nestjs/swagger';
import { Exclude } from 'class-transformer';
import { CampusModel, VenueModel } from 'types';

export class VenueEntity implements VenueModel {
  @ApiProperty()
  id: number = null;

  @ApiProperty()
  name: string = null;

  @ApiProperty()
  building: string = null;

  @ApiProperty()
  capacity: number = null;

  @ApiProperty()
  campusId: number = null;

  @ApiProperty()
  campus: CampusModel = null;

  @Exclude()
  createdAt: Date = null;

  @Exclude()
  updatedAt: Date = null;

  constructor(data: Partial<VenueModel> = {}) {
    Object.assign(this, data);
  }
}
