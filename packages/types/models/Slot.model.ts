import { Slot } from '@prisma/client';
import { CampusModel } from './Campus.model';
import { DayModel } from './Day.model';

export class SlotModel implements Slot {
  id: number = null;
  name: string = null;
  startTime: Date = null;
  endTime: Date = null;
  campusId: number = null;
  campus?: CampusModel = null;
  dayId: number = null;
  day?: DayModel = null;
  createdAt: Date = null;
  updatedAt: Date = null;
}
