import { ApiProperty } from '@nestjs/swagger';
import { $Enums, ScheduledClass } from '@prisma/client';
import { Exclude } from 'class-transformer';
import { SlotEntity } from './Slot.entity';
import { VenueEntity } from './Venue.entity';
import { SectionEntity } from './Section.entity';

export class ScheduledClassEntity implements ScheduledClass {
  @ApiProperty()
  id: number = null;

  @ApiProperty()
  type: $Enums.ClassType = null;

  @ApiProperty()
  slotId: number = null;

  @ApiProperty()
  slot: SlotEntity = null;

  @ApiProperty()
  venueId: number = null;

  @ApiProperty()
  venue: VenueEntity = null;

  @ApiProperty()
  sectionId: number = null;

  @ApiProperty()
  section: SectionEntity = null;

  @Exclude()
  createdAt: Date = null;

  @Exclude()
  updatedAt: Date = null;

  constructor(partial: Partial<ScheduledClassEntity>) {
    Object.assign(this, partial);
  }
}
