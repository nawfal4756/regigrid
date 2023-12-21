import { Injectable } from '@nestjs/common';
import { SemesterDTO } from 'src/core';
import { SemesterRepository } from 'src/repositories/semester.repository';

@Injectable()
export class SemesterService {
  constructor(private _semesterRepo: SemesterRepository) {}

  async getAll() {
    return await this._semesterRepo.getAll();
  }

  async getById(id: number) {
    return await this._semesterRepo.getById(id);
  }

  async add(data: SemesterDTO) {
    return await this._semesterRepo.add(data);
  }

  async update(id: number, data: SemesterDTO) {
    return await this._semesterRepo.update(id, data);
  }

  async delete(id: number) {
    const res = await this.getById(id);
    if (!res) return null;
    return await this._semesterRepo.delete(id);
  }
}
