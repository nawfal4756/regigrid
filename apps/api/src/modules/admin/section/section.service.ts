import { Injectable } from '@nestjs/common';
import { SectionDTO } from 'src/core';
import { SectionRepository } from 'src/repositories/section.repository';

@Injectable()
export class SectionService {
  constructor(private _sectionRepo: SectionRepository) {}

  async getAll() {
    return await this._sectionRepo.getAll();
  }

  async getById(id: number) {
    return await this._sectionRepo.getById(id);
  }

  async getByCourseSemesterId(courseSemesterId: number) {
    return await this._sectionRepo.getByCourseSemesterId(courseSemesterId);
  }

  async add(data: SectionDTO) {
    return await this._sectionRepo.add(data);
  }

  async update(id: number, data: SectionDTO) {
    return await this._sectionRepo.update(id, data);
  }

  async delete(id: number) {
    const res = await this.getById(id);
    if (!res) return null;
    return await this._sectionRepo.delete(id);
  }
}
