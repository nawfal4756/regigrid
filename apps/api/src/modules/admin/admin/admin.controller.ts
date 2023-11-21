import { Controller, UseGuards, Get, Post, Put, Delete } from '@nestjs/common';
import { ApiOAuth2, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { AdminAccess } from 'src/auth/utils/AdminAccess.decorator';
import { AdminAccessGuard } from 'src/auth/utils/AdminAccess.guard';
import { AdminType } from 'types';
import { AdminDTO, AdminEntity } from 'src/core';
import { AdminService } from './admin.service';

@Controller('admin')
@UseGuards(AdminAccessGuard)
@AdminAccess([AdminType.AdminRights])
@ApiTags('Admin')
@ApiOAuth2(['email', 'profile'])
export class AdminController {
  constructor(private _adminService: AdminService) {}

  @Get('')
  @ApiResponse({ status: 200, type: [AdminEntity] })
  async getAdmins() {
    const res = await this._adminService.getAdmins();
    return res.map((admin) => new AdminEntity(admin));
  }

  @Get(':email')
  @ApiParam({ name: 'email', type: String })
  @ApiResponse({ status: 200, type: AdminEntity })
  async getAdminByEmail(email: string) {
    return new AdminEntity(await this._adminService.getAdminByEmail(email));
  }

  @Post('')
  @ApiResponse({ status: 200, type: AdminDTO })
  async addAdmin(data: AdminDTO) {
    return new AdminEntity(await this._adminService.addAdmin(data));
  }

  @Put(':email')
  @ApiParam({ name: 'email', type: String })
  @ApiResponse({ status: 200, type: AdminDTO })
  async updateAdmin(email: string, data: AdminDTO) {
    return new AdminEntity(await this._adminService.updateAdmin(email, data));
  }

  @Delete(':email')
  @ApiParam({ name: 'email', type: String })
  @ApiResponse({ status: 200, type: AdminEntity })
  async deleteAdmin(email: string) {
    return new AdminEntity(await this._adminService.deleteAdmin(email));
  }
}
