import { Student } from '@prisma/client';

export class StudentEntity implements Student {
  rollNumber: string = null;
  name: string = null;
  email: string = null;
  batchId: number = null;
  profilePicture: string = null;
  cgpa: number = null;
  deviceId: string = null;
  createdAt: Date = null;
  updatedAt: Date = null;
  role: string = null;
}
