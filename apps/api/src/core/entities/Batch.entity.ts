import { ApiProperty } from '@nestjs/swagger';
import { Exclude } from 'class-transformer';
import { BatchModel } from 'types';

export class BatchEntity implements BatchModel {
  @ApiProperty()
  id: number = null;

  @ApiProperty()
  name: string = null;

  @Exclude()
  createdAt: Date = null;

  @Exclude()
  updatedAt: Date = null;

  constructor(partial: Partial<BatchEntity>) {
    Object.assign(this, partial);
  }
}
