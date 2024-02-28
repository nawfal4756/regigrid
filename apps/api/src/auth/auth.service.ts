import {
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { AdminRepository } from 'src/repositories/admin.repository';
import { StudentRepository } from 'src/repositories/student.repository';
import { TeacherRepository } from 'src/repositories/teacher.repository';
import { UserDTO, UserType } from 'src/core';
import { Admin, Student, Teacher } from '@prisma/client';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AuthService {
  constructor(
    private _studentRepo: StudentRepository,
    private _adminRepo: AdminRepository,
    private _teacherRepo: TeacherRepository,
    private _config: ConfigService,
  ) {}
  async validateUser(
    email: string,
  ): Promise<UserDTO<Student | Teacher | Admin>> {
    const student = await this._studentRepo.getByEmail(email);
    if (student != null) {
      return { user: student, role: UserType.Student };
    }

    const teacher = await this._teacherRepo.getById(email);
    if (teacher != null) {
      return { user: teacher, role: UserType.Teacher };
    }

    const admin = await this._adminRepo.getById(email);
    if (admin != null) {
      return { user: admin, role: UserType.Admin };
    }

    throw new UnauthorizedException('User not found');
  }
}
