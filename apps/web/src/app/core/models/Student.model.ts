import { Campus } from './Campus.model';
import { Domain } from './Domain.model';

export class Student {
  rollNumber: string = null;
  name: string = null;
  email: string = null;
  batchId: number = null;
  profilePicture: string = null;
  campusId: number = null;
  campus: Campus = null;
  domainShortForm: string = null;
  domain: Domain = null;
  cgpa: number = null;
  createdAt: Date = null;
  updatedAt: Date = null;
}
