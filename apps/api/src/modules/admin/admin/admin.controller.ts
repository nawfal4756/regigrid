import {
  Controller,
  UseGuards,
  Get,
  Post,
  Put,
  Delete,
  NotFoundException,
} from '@nestjs/common';
import { ApiOAuth2, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { AdminAccess } from 'src/auth/utils/AdminAccess.decorator';
import { AdminAccessGuard } from 'src/auth/utils/AdminAccess.guard';
import { AdminType } from 'types';
import { AdminDTO, AdminEntity } from 'src/core';
import { AdminService } from './admin.service';

@Controller('admin')
// @UseGuards(AdminAccessGuard)
// @AdminAccess([AdminType.AdminRights])
@ApiTags('Admin')
// @ApiOAuth2(['email', 'profile'])
export class AdminController {
  constructor(private _adminService: AdminService) {}

  @Get('')
  @ApiResponse({ status: 200, type: [AdminEntity] })
  async getAdmins() {
    const res = await this._adminService.getAll();
    return res.map((admin) => new AdminEntity(admin));
  }

  @Get(':email')
  @ApiParam({ name: 'email', type: String })
  @ApiResponse({ status: 200, type: AdminEntity })
  @ApiResponse({ status: 404, description: 'Admin not found' })
  async getAdminByEmail(email: string) {
    const res = await this._adminService.getById(email);
    if (res) return new AdminEntity(res);
    throw new NotFoundException('Admin not found');
  }

  @Post('')
  @ApiResponse({ status: 200, type: AdminDTO })
  async addAdmin(data: AdminDTO) {
    return new AdminEntity(await this._adminService.add(data));
  }

  @Put(':email')
  @ApiParam({ name: 'email', type: String })
  @ApiResponse({ status: 200, type: AdminDTO })
  async updateAdmin(email: string, data: AdminDTO) {
    return new AdminEntity(await this._adminService.update(email, data));
  }

  @Delete(':email')
  @ApiParam({ name: 'email', type: String })
  @ApiResponse({ status: 200, type: AdminEntity })
  @ApiResponse({ status: 404, description: 'Admin not found' })
  async deleteAdmin(email: string) {
    const res = await this._adminService.delete(email);
    if (!res) throw new NotFoundException('Admin not found');
    return new AdminEntity(res);
  }
}
