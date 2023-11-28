import { ApiProperty } from '@nestjs/swagger';
import { Exclude } from 'class-transformer';
import { CityModel } from 'types';

export class CityEntity implements CityModel {
  @ApiProperty()
  id: number = null;

  @ApiProperty()
  name: string = null;

  @Exclude()
  createdAt: Date = null;

  @Exclude()
  updatedAt: Date = null;

  constructor(partial: Partial<CityEntity>) {
    Object.assign(this, partial);
  }
}
