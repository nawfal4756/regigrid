import { Injectable } from '@nestjs/common';
import { DayDTO } from 'src/core';
import { DayRepository } from 'src/repositories/day.repository';

@Injectable()
export class DayService {
  constructor(private _dayRepo: DayRepository) {}

  async getById(id: number) {
    return await this._dayRepo.getById(id);
  }

  async getAll(campusId: number) {
    return await this._dayRepo.getAll(campusId);
  }

  async add(data: DayDTO) {
    return await this._dayRepo.add(data);
  }

  async update(id: number, data: DayDTO) {
    return await this._dayRepo.update(id, data);
  }

  async delete(id: number) {
    const res = await this.getById(id);
    if (!res) return null;
    return await this._dayRepo.delete(id);
  }
}
