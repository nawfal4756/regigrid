import { Venue } from '@prisma/client';
import { CampusModel } from './Campus.model';

export class VenueModel implements Venue {
  id: number = null;
  name: string = null;
  building: string = null;
  capacity: number = null;
  campusId: number = null;
  campus?: CampusModel = null;
  createdAt: Date = null;
  updatedAt: Date = null;
}
