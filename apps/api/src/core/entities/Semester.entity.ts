import { ApiProperty } from '@nestjs/swagger';
import { Exclude } from 'class-transformer';
import { SemesterModel } from 'types';

export class SemesterEntity implements SemesterModel {
  @ApiProperty()
  id: number = null;

  @ApiProperty()
  name: string = null;

  @ApiProperty()
  active: boolean = null;

  @Exclude()
  createdAt: Date = null;

  @Exclude()
  updatedAt: Date = null;

  constructor(partial: Partial<SemesterEntity>) {
    Object.assign(this, partial);
  }
}
