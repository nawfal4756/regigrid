import { Injectable } from '@nestjs/common';
import { Roles } from '@prisma/client';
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

  async addRole(data: Roles) {
    return await this._rolesRepo.add(data);
  }

  async updateRole(id: number, data: Roles) {
    return await this._rolesRepo.update(id, data);
  }

  async deleteRole(id: number) {
    return await this._rolesRepo.delete(id);
  }
}
