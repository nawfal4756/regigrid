import { Admin, Roles } from '@prisma/client';

export class AdminEntity implements Admin {
  id: number = null;
  name: string = null;
  email: string = null;
  profilePicture: string = null;
  roleId: number = null;
  campusId: number = null;
  deviceId: string = null;
  createdAt: Date;
  updatedAt: Date;
  role: Roles[] = null;
}
