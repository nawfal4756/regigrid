import { Injectable } from '@nestjs/common';
import { TeacherDTO } from 'src/core';
import { TeacherRepository } from 'src/repositories/teacher.repository';

@Injectable()
export class TeacherService {
  constructor(private _teacherRepo: TeacherRepository) {}

  async getAll(campusId: number) {
    return await this._teacherRepo.getAll(campusId);
  }

  async getById(email: string) {
    return await this._teacherRepo.getById(email);
  }

  async add(data: TeacherDTO) {
    return await this._teacherRepo.add(data);
  }

  async update(email: string, data: TeacherDTO) {
    return await this._teacherRepo.update(email, data);
  }

  async delete(email: string) {
    const res = await this.getById(email);
    if (!res) return null;
    return await this._teacherRepo.delete(email);
  }
}
