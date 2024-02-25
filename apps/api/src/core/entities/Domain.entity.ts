import { ApiProperty } from '@nestjs/swagger';
import { Domain } from '@prisma/client';
import { Exclude } from 'class-transformer';

export class DomainEntity implements Domain {
  @ApiProperty()
  shortForm: string = null;

  @ApiProperty()
  name: string = null;

  @Exclude()
  createdAt: Date = null;

  @Exclude()
  updatedAt: Date = null;

  constructor(data: Partial<DomainEntity> = {}) {
    Object.assign(this, data);
  }
}
