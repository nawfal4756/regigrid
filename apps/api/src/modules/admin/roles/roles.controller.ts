import {
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  UseGuards,
  Body,
  ParseIntPipe,
  NotFoundException,
} from '@nestjs/common';
import {
  ApiBody,
  ApiOAuth2,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { RolesService } from './roles.service';
import { AdminType } from 'types';
import { AdminAccess } from 'src/auth/utils/AdminAccess.decorator';
import { AdminAccessGuard } from 'src/auth/utils/AdminAccess.guard';
import { RoleDTO, RoleEntity } from 'src/core';

@Controller('roles')
// @UseGuards(AdminAccessGuard)
// @AdminAccess([AdminType.AdminRights])
@ApiTags('Roles')
// @ApiOAuth2(['email', 'profile'])
export class RolesController {
  constructor(private _rolesService: RolesService) {}

  @Get('')
  @ApiResponse({ status: 200, type: [RoleEntity] })
  async getAllRoles(): Promise<RoleEntity[]> {
    const items = await this._rolesService.getAll();
    return items.map((item) => new RoleEntity(item));
  }

  @Get(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 404, description: 'Role not found' })
  @ApiResponse({ status: 200, type: RoleEntity })
  async getRoleById(@Param('id', ParseIntPipe) id: number): Promise<RoleDTO> {
    const res = await this._rolesService.getById(id);
    if (!res) throw new NotFoundException('Role not found');
    return new RoleEntity(res);
  }

  @Post('')
  @ApiBody({ type: RoleDTO })
  @ApiResponse({ status: 200, type: RoleEntity })
  async addRole(@Body() data: RoleDTO) {
    return new RoleEntity(await this._rolesService.add(data));
  }

  @Put(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: RoleDTO })
  @ApiResponse({ status: 200, type: RoleEntity })
  async updateRole(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: RoleDTO,
  ) {
    return new RoleEntity(await this._rolesService.update(id, data));
  }

  @Delete(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: RoleEntity })
  @ApiResponse({ status: 404, description: 'Role not found' })
  async deleteRole(@Param('id', ParseIntPipe) id: number) {
    const res = await this._rolesService.delete(id);
    if (!res) throw new NotFoundException('Role not found');
    return new RoleEntity(res);
  }
}
