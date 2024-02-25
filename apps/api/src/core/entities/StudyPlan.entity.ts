import { ApiProperty } from '@nestjs/swagger';
import { StudyPlan } from '@prisma/client';
import { Exclude } from 'class-transformer';
import { DomainEntity } from './Domain.entity';
import { BatchEntity } from './Batch.entity';

export class StudyPlanEntity implements StudyPlan {
  @ApiProperty()
  id: number = null;

  @ApiProperty()
  shortForm: string = null;

  @ApiProperty()
  domain?: DomainEntity = null;

  @ApiProperty()
  batchId: number = null;

  @ApiProperty()
  batch?: BatchEntity = null;

  @ApiProperty()
  minCreditHours: number = null;

  @Exclude()
  createdAt: Date = null;

  @Exclude()
  updatedAt: Date = null;

  constructor(partial: Partial<StudyPlanEntity>) {
    Object.assign(this, partial);
  }
}
