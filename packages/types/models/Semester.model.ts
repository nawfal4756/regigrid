import { Semester } from '@prisma/client';

export class SemesterModel implements Semester {
  id: number = null;
  name: string = null;
  active: boolean = null;
  createdAt: Date = null;
  updatedAt: Date = null;
}
