import { Injectable } from '@nestjs/common';
import { AdminDTO } from 'src/core';
import { AdminRepository } from 'src/repositories/admin.repository';

@Injectable()
export class AdminService {
  constructor(private _adminRepo: AdminRepository) {}

  async getAll() {
    return await this._adminRepo.getAll();
  }

  async getById(email: string) {
    return await this._adminRepo.getById(email);
  }

  async add(data: AdminDTO) {
    return await this._adminRepo.add(data);
  }

  async update(email: string, data: AdminDTO) {
    return await this._adminRepo.update(email, data);
  }

  async delete(email: string) {
    const res = await this.getById(email);
    if (!res) return null;
    return await this._adminRepo.delete(email);
  }
}
