import { Domain } from '@prisma/client';

export class DomainModel implements Domain {
  shortForm: string = null;
  name: string = null;
  createdAt: Date = null;
  updatedAt: Date = null;
}
