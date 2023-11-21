import { Campus } from '@prisma/client';

export class CampusModel implements Campus {
  id: number = null;
  name: string = null;
  city: string = null;
  createdAt: Date = null;
  updatedAt: Date = null;
}
