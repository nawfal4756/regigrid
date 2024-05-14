import { ApiProperty } from '@nestjs/swagger';
import { SectionsClash } from '@prisma/client';
import { SectionEntity } from './Section.entity';
import { Exclude } from 'class-transformer';

export class SectionsClashEntity implements SectionsClash {
  @ApiProperty()
  sectionId1: number = null;

  @ApiProperty()
  section1: SectionEntity = null;

  @ApiProperty()
  sectionId2: number = null;

  @ApiProperty()
  section2: SectionEntity = null;

  @ApiProperty()
  isClash: boolean = null;

  @Exclude()
  createdAt: Date = null;

  @Exclude()
  updatedAt: Date = null;

  constructor(partial: Partial<SectionsClashEntity>) {
    Object.assign(this, partial);
  }
}
