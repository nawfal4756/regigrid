import { Injectable } from '@nestjs/common';
import { AdminDTO } from 'src/core';
import { AdminRepository } from 'src/repositories/admin.repository';

@Injectable()
export class AdminService {
  constructor(private _adminRepo: AdminRepository) {}

  async getAdmins() {
    return await this._adminRepo.getAll();
  }

  async getAdminByEmail(email: string) {
    return await this._adminRepo.getById(email);
  }

  async addAdmin(data: AdminDTO) {
    return await this._adminRepo.add(data);
  }

  async updateAdmin(email: string, data: AdminDTO) {
    return await this._adminRepo.update(email, data);
  }

  async deleteAdmin(email: string) {
    return await this._adminRepo.delete(email);
  }
}
