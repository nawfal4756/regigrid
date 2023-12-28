import { Student } from '@prisma/client';
import { CampusModel } from './Campus.model';
import { DomainModel } from './Domain.model';

export class StudentModel implements Student {
  rollNumber: string = null;
  name: string = null;
  email: string = null;
  batchId: number = null;
  profilePicture: string = null;
  campusId: number = null;
  campus?: CampusModel = null;
  domainShortForm: string = null;
  domain?: DomainModel = null;
  cgpa: number = null;
  createdAt: Date = null;
  updatedAt: Date = null;
}
