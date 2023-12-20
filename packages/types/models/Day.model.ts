import { Day } from '@prisma/client';
import { CampusModel } from './Campus.model';

export class DayModel implements Day {
  id: number = null;
  name: string = null;
  campusId: number = null;
  campus?: CampusModel = null;
  createdAt: Date = null;
  updatedAt: Date = null;
}
