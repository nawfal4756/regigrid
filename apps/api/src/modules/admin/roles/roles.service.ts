import { Injectable } from '@nestjs/common';
import { RoleDTO } from 'src/core';
import { RolesRepository } from 'src/repositories/roles.repository';

@Injectable()
export class RolesService {
  constructor(private _rolesRepo: RolesRepository) {}

  async getAllRoles() {
    return await this._rolesRepo.getAll();
  }

  async getRoleById(id: number) {
    return await this._rolesRepo.getById(id);
  }

  async addRole(data: RoleDTO) {
    return await this._rolesRepo.add(data);
  }

  async updateRole(id: number, data: RoleDTO) {
    return await this._rolesRepo.update(id, data);
  }

  async deleteRole(id: number) {
    return await this._rolesRepo.delete(id);
  }
}
