import { ApiProperty } from '@nestjs/swagger';
import { Section } from '@prisma/client';
import { Exclude } from 'class-transformer';

export class SectionEntity implements Section {
  @ApiProperty()
  id: number = null;

  @ApiProperty()
  name: string = null;

  @ApiProperty()
  courseSemesterId: number = null;

  @ApiProperty()
  strength: number = null;

  @ApiProperty()
  availableSeats: number = null;

  @Exclude()
  createdAt: Date = null;

  @Exclude()
  updatedAt: Date = null;

  constructor(partial: Partial<SectionEntity>) {
    Object.assign(this, partial);
  }
}
