import {
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { ApiBody, ApiOAuth2, ApiTags } from '@nestjs/swagger';
import { RolesService } from './roles.service';
import { Roles } from '@prisma/client';
import { AdminType, RoleEntity } from 'src/core';
import { AdminAccess } from 'src/auth/utils/AdminAccess.decorator';
import { AdminAccessGuard } from 'src/auth/utils/AdminAccess.guard';

@Controller('roles')
@UseGuards(AdminAccessGuard)
@AdminAccess([AdminType.AdminRights])
@ApiTags('Roles')
@ApiOAuth2(['email', 'profile'])
export class RolesController {
  constructor(private _rolesService: RolesService) {}

  @Get('')
  async getAllRoles() {
    return await this._rolesService.getAllRoles();
  }

  @Get(':id')
  async getRoleById(@Param('id') id: number) {
    return await this._rolesService.getRoleById(id);
  }

  @Post('')
  @ApiBody({ type: RoleEntity })
  async addRole(data: Roles) {
    return await this._rolesService.addRole(data);
  }

  @Put(':id')
  async updateRole(@Param('id') id: number, data: Roles) {
    return await this._rolesService.updateRole(id, data);
  }

  @Delete(':id')
  async deleteRole(@Param('id') id: number) {
    return await this._rolesService.deleteRole(id);
  }
}
