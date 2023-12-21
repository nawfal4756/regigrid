import { Campus } from '@prisma/client';
import { CityModel } from './City.model';

export class CampusModel implements Campus {
  id: number = null;
  name: string = null;
  cityId: number = null;
  city?: CityModel = null;
  createdAt: Date = null;
  updatedAt: Date = null;
}
