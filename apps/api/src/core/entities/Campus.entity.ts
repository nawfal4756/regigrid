import { ApiProperty } from '@nestjs/swagger';
import { Exclude } from 'class-transformer';
import { CityModel } from 'types';
import { CampusModel } from 'types';

export class CampusEntity implements CampusModel {
  @ApiProperty()
  id: number = null;

  @ApiProperty()
  name: string = null;

  @ApiProperty()
  cityId: number = null;

  @ApiProperty()
  city: CityModel = null;

  @Exclude()
  createdAt: Date = null;

  @Exclude()
  updatedAt: Date = null;

  constructor(partial: Partial<CampusEntity>) {
    Object.assign(this, partial);
  }
}
