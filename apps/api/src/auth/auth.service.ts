import { Injectable } from '@nestjs/common';
import { Admin, Student, Teacher } from '@prisma/client';
import { UserType } from 'src/core';
import { UserDTO } from 'src/core/dto';
import { AdminRepository } from 'src/repositories/admin.repository';
import { StudentRepository } from 'src/repositories/student.repository';
import { TeacherRepository } from 'src/repositories/teacher.repository';

@Injectable()
export class AuthService {
  constructor(
    private _studentRepo: StudentRepository,
    private _adminRepo: AdminRepository,
    private _teacherRepo: TeacherRepository,
  ) {}
  async validateUser(
    email: string,
  ): Promise<UserDTO<Student | Teacher | Admin>> {
    const student = await this._studentRepo.getByEmail(email);
    if (student != null) {
      return { user: student, role: UserType.Student };
    }

    const teacher = await this._teacherRepo.getByEmail(email);
    if (teacher != null) {
      return { user: teacher, role: UserType.Teacher };
    }

    const admin = await this._adminRepo.getByEmail(email);
    if (admin != null) {
      return { user: admin, role: UserType.Admin };
    }

    return { user: null, role: null };
  }
}
