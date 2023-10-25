import { Injectable } from '@nestjs/common';
import { Student, Teacher, Admin } from '@prisma/client';

@Injectable()
export class AuthService {
  constructor() {}
  validateUser(user: Student | Teacher | Admin) {
    return user;
  }
}
