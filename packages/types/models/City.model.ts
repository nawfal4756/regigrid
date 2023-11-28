import { City } from '@prisma/client';

export class CityModel implements City {
  id: number = null;
  name: string = null;
  createdAt: Date = null;
  updatedAt: Date = null;
}
