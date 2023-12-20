import { Admin } from '@prisma/client';
import { RolesModel } from './Roles.model';
import { CampusModel } from './Campus.model';

export class AdminModel implements Admin {
  email: string = null;
  name: string = null;
  profilePicture: string = null;
  roleId: number = null;
  role?: RolesModel = null;
  campusId: number = null;
  campus?: CampusModel = null;
  createdAt: Date = null;
  updatedAt: Date = null;
}
