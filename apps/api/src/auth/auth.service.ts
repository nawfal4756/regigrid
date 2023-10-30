import { Injectable } from '@nestjs/common';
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
  async validateUser(email: string) {
    const student = await this._studentRepo.getByEmail(email);
    if (student != null) {
      return { user: student, role: 'student' };
    }

    const teacher = await this._teacherRepo.getByEmail(email);
    if (teacher != null) {
      return { user: teacher, role: 'teacher' };
    }

    const admin = await this._adminRepo.getByEmail(email);
    if (admin != null) {
      return { user: admin, role: 'admin' };
    }

    return null;
  }

  async login(data: any) {
    const { user, role } = data;
    const payload = { sub: user.email, role: role };
    return payload;
  }
}
