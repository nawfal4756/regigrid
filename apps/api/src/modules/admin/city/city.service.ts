import { Injectable } from '@nestjs/common';
import { CityDTO } from 'src/core';
import { CityRepository } from 'src/repositories/city.repository';

@Injectable()
export class CityService {
  constructor(private _cityRepo: CityRepository) {}

  async getById(id: number) {
    return await this._cityRepo.getById(id);
  }

  async getAll() {
    return await this._cityRepo.getAll();
  }

  async add(data: CityDTO) {
    return await this._cityRepo.add(data);
  }

  async update(id: number, data: CityDTO) {
    return await this._cityRepo.update(id, data);
  }

  async delete(id: number) {
    const res = await this.getById(id);
    if (!res) return null;
    return await this._cityRepo.delete(id);
  }
}
