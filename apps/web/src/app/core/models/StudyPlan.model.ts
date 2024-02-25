import { Batch } from './Batch.model';
import { Domain } from './Domain.model';

export class StudyPlan {
  id: number = null;
  shortForm: string = null;
  domain: Domain = null;
  batchId: number = null;
  batch: Batch = null;
  minCreditHours: number = null;
  createdAt: Date = null;
  updatedAt: Date = null;
}
