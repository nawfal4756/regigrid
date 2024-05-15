import { Campus } from './Campus.model';
import { Day } from './Day.model';

export class Slot {
  id: number = null;
  name: string = null;
  startTime: string = null;
  endTime: string = null;
  campusId: number = null;
  campus: Campus = null;
  dayId: number = null;
  day: Day = null;
  createdAt: Date = null;
  updatedAt: Date = null;
}
