import { Injectable } from '@nestjs/common';
import { StudentRepository } from 'src/repositories/student.repository';

@Injectable()
export class StudentService {
  constructor(private studentRepo: StudentRepository) {}

  async getAll() {
    return await this.studentRepo.getAll();
  }

  async getById(id: string) {
    return await this.studentRepo.getById(id);
  }

  async getInfoByEmail(email: string) {
    return await this.studentRepo.getInfoByEmail(email);
  }
}
