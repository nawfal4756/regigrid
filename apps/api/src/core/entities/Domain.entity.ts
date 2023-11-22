import { ApiProperty } from '@nestjs/swagger';
import { Exclude } from 'class-transformer';
import { DomainModel } from 'types';

export class DomainEntity implements DomainModel {
  @ApiProperty()
  shortForm: string = null;

  @ApiProperty()
  name: string = null;

  @Exclude()
  createdAt: Date = null;

  @Exclude()
  updatedAt: Date = null;

  constructor(data: Partial<DomainModel> = {}) {
    Object.assign(this, data);
  }
}
