import { Injectable } from '@nestjs/common';
import { CourseAddDTO } from 'src/core';
import { CourseRepository } from 'src/repositories/course.repository';

@Injectable()
export class CourseService {
  constructor(private _courseRepo: CourseRepository) {}

  async getById(code: string) {
    return await this._courseRepo.getById(code);
  }

  async getAll() {
    return await this._courseRepo.getAll();
  }

  async add(data: CourseAddDTO) {
    return await this._courseRepo.add(data);
  }

  async update(code: string, data: CourseAddDTO) {
    return await this._courseRepo.update(code, data);
  }

  async delete(code: string) {
    const res = await this.getById(code);
    if (!res) return null;
    return await this._courseRepo.delete(code);
  }
}
