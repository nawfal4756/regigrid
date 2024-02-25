import { ApiProperty } from '@nestjs/swagger';
import { Exclude } from 'class-transformer';
import { CampusEntity } from './Campus.entity';
import { Venue } from '@prisma/client';

export class VenueEntity implements Venue {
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
  campus?: CampusEntity = null;

  @Exclude()
  createdAt: Date = null;

  @Exclude()
  updatedAt: Date = null;

  constructor(data: Partial<VenueEntity> = {}) {
    Object.assign(this, data);
  }
}
