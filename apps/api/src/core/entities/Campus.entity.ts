import { ApiProperty } from '@nestjs/swagger';
import { Campus } from '@prisma/client';
import { Exclude } from 'class-transformer';
import { CityEntity } from './City.entity';

export class CampusEntity implements Campus {
  @ApiProperty()
  id: number = null;

  @ApiProperty()
  name: string = null;

  @ApiProperty()
  cityId: number = null;

  @ApiProperty()
  city?: CityEntity = null;

  @Exclude()
  createdAt: Date = null;

  @Exclude()
  updatedAt: Date = null;

  constructor(partial: Partial<CampusEntity>) {
    Object.assign(this, partial);
  }
}
