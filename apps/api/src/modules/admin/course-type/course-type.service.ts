import { Injectable } from '@nestjs/common';
import { CourseTypeDTO } from 'src/core';
import { CourseTypeRepository } from 'src/repositories/course-type.repository';

@Injectable()
export class CourseTypeService {
  constructor(private _courseTypeRepo: CourseTypeRepository) {}

  async getById(id: number) {
    return await this._courseTypeRepo.getById(id);
  }

  async getAll() {
    return await this._courseTypeRepo.getAll();
  }

  async add(data: CourseTypeDTO) {
    return await this._courseTypeRepo.add(data);
  }

  async update(id: number, data: CourseTypeDTO) {
    return await this._courseTypeRepo.update(id, data);
  }

  async delete(id: number) {
    return await this._courseTypeRepo.delete(id);
  }
}
