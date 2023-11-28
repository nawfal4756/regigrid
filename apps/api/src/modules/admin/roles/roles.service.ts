import { Injectable } from '@nestjs/common';
import { RoleDTO } from 'src/core';
import { RolesRepository } from 'src/repositories/roles.repository';

@Injectable()
export class RolesService {
  constructor(private _rolesRepo: RolesRepository) {}

  async getAll() {
    return await this._rolesRepo.getAll();
  }

  async getById(id: number) {
    return await this._rolesRepo.getById(id);
  }

  async add(data: RoleDTO) {
    return await this._rolesRepo.add(data);
  }

  async update(id: number, data: RoleDTO) {
    return await this._rolesRepo.update(id, data);
  }

  async delete(id: number) {
    const res = await this.getById(id);
    if (!res) return null;
    return await this._rolesRepo.delete(id);
  }
}
