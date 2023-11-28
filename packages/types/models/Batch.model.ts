import { Batch } from '@prisma/client';

export class BatchModel implements Batch {
  id: number = null;
  name: string = null;
  createdAt: Date = null;
  updatedAt: Date = null;
}
