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
@UseGuards(AdminAccessGuard)
@AdminAccess([AdminType.AdminRights])
@ApiTags('Roles')
@ApiOAuth2(['email', 'profile'])
export class RolesController {
  constructor(private _rolesService: RolesService) {}

  @Get('')
  @ApiResponse({ status: 200, type: [RoleEntity] })
  async getAllRoles(): Promise<RoleEntity[]> {
    const items = await this._rolesService.getAllRoles();
    return items.map((item) => new RoleEntity(item));
  }

  @Get(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: RoleEntity })
  async getRoleById(@Param('id', ParseIntPipe) id: number): Promise<RoleDTO> {
    console.log(id);
    return new RoleEntity(await this._rolesService.getRoleById(id));
  }

  @Post('')
  @ApiBody({ type: RoleDTO })
  @ApiResponse({ status: 200, type: RoleEntity })
  async addRole(@Body() data: RoleDTO) {
    return await this._rolesService.addRole(data);
  }

  @Put(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: RoleDTO })
  @ApiResponse({ status: 200, type: RoleEntity })
  async updateRole(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: RoleDTO,
  ) {
    return await this._rolesService.updateRole(id, data);
  }

  @Delete(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: RoleEntity })
  async deleteRole(@Param('id', ParseIntPipe) id: number) {
    return await this._rolesService.deleteRole(id);
  }
}
