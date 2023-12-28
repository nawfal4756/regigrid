import { ApiProperty } from '@nestjs/swagger';
import { Exclude } from 'class-transformer';
import { BatchModel, DomainModel, StudyPlanModel } from 'types';

export class StudyPlanEntity implements StudyPlanModel {
  @ApiProperty()
  id: number = null;

  @ApiProperty()
  shortForm: string = null;

  @ApiProperty()
  domain?: DomainModel = null;

  @ApiProperty()
  batchId: number = null;

  @ApiProperty()
  batch?: BatchModel = null;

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
