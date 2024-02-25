import { Campus } from './Campus.model';

export class Venue {
  id: number = null;
  name: string = null;
  building: string = null;
  capacity: number = null;
  campusId: number = null;
  campus: Campus = null;
  createdAt: Date = null;
  updatedAt: Date = null;
}
