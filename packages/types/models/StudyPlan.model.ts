import { StudyPlan } from '@prisma/client';
import { DomainModel } from './Domain.model';
import { BatchModel } from './Batch.model';

export class StudyPlanModel implements StudyPlan {
  id: number = null;
  shortForm: string = null;
  domain?: DomainModel = null;
  batchId: number = null;
  batch?: BatchModel = null;
  minCreditHours: number = null;
  createdAt: Date = null;
  updatedAt: Date = null;
}
