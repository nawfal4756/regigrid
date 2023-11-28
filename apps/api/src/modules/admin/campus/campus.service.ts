import { Injectable } from '@nestjs/common';
import { CampusDTO } from 'src/core';
import { CampusRepository } from 'src/repositories/campus.repository';

@Injectable()
export class CampusService {
  constructor(private _campusRepo: CampusRepository) {}

  async getById(id: number) {
    return await this._campusRepo.getById(id);
  }

  async getAll() {
    return await this._campusRepo.getAll();
  }

  async add(data: CampusDTO) {
    return await this._campusRepo.add(data);
  }

  async update(id: number, data: CampusDTO) {
    return await this._campusRepo.update(id, data);
  }

  async delete(id: number) {
    const res = await this.getById(id);
    if (!res) return null;
    return await this._campusRepo.delete(id);
  }
}
