import { ApiProperty } from '@nestjs/swagger';
import { Batch } from '@prisma/client';
import { Exclude } from 'class-transformer';

export class BatchEntity implements Batch {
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
