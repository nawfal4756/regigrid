import { ApiProperty } from '@nestjs/swagger';
import { CampusEntity } from './Campus.entity';
import { Day } from '@prisma/client';
import { Exclude } from 'class-transformer';

export class DayEntity implements Day {
  @ApiProperty()
  id: number = null;

  @ApiProperty()
  name: string = null;

  @ApiProperty()
  campusId: number = null;

  @ApiProperty()
  campus?: CampusEntity = null;

  @Exclude()
  createdAt: Date = null;

  @Exclude()
  updatedAt: Date = null;

  constructor(partial: Partial<DayEntity>) {
    Object.assign(this, partial);
  }
}
