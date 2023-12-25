import { CourseType } from '@prisma/client';

export class CourseTypeModel implements CourseType {
  id: number = null;
  name: string = null;
  createdAt: Date = null;
  updatedAt: Date = null;
}
