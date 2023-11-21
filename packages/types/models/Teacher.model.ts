import { Teacher } from '@prisma/client';

export class TeacherModel implements Teacher {
  id: number = null;
  name: string = null;
  email: string = null;
  profilePicture: string = null;
  teacherRoom: string = null;
  campusId: number = null;
  deviceId: string = null;
  createdAt: Date = null;
  updatedAt: Date = null;
}
