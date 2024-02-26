import { ApiProperty } from '@nestjs/swagger';
import { City } from '@prisma/client';
import { Exclude } from 'class-transformer';

export class CityEntity implements City {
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
