import {
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  Post,
  Put,
  Req,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import { TeacherService } from './teacher.service';
import {
  ApiBody,
  ApiOAuth2,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { AdminType, TeacherDTO, TeacherEntity, UserDTO } from 'src/core';
import { AdminAccess } from 'src/auth/utils/AdminAccess.decorator';
import { AdminAccessGuard } from 'src/auth/utils/AdminAccess.guard';
import { Request } from 'express';
import { Admin } from '@prisma/client';

@Controller('teacher')
@UseGuards(AdminAccessGuard)
@AdminAccess([AdminType.AdminRights])
@ApiTags('Teacher')
@ApiOAuth2(['email', 'profile'])
export class TeacherController {
  constructor(private readonly _teacherService: TeacherService) {}

  @Get('')
  @ApiResponse({ status: 200, type: [TeacherEntity] })
  async getAllRoles(@Req() req: Request) {
    if (!req.user) {
      throw new UnauthorizedException();
    }
    const user = req.user as UserDTO<Admin>;
    const items = await this._teacherService.getAll(user.user.campusId);
    return items.map((item) => new TeacherEntity(item));
  }

  @Get(':email')
  @ApiParam({ name: 'email', type: Number })
  @ApiResponse({ status: 404, description: 'Teacher not found' })
  @ApiResponse({ status: 200, type: TeacherEntity })
  async getRoleById(@Param('email') email: string) {
    const res = await this._teacherService.getById(email);
    if (!res) throw new NotFoundException('Teacher not found');
    return new TeacherEntity(res);
  }

  @Post('')
  @ApiBody({ type: TeacherDTO })
  @ApiResponse({ status: 200, type: TeacherEntity })
  async addRole(@Body() data: TeacherDTO) {
    return new TeacherEntity(await this._teacherService.add(data));
  }

  @Put(':email')
  @ApiParam({ name: 'email', type: Number })
  @ApiBody({ type: TeacherDTO })
  @ApiResponse({ status: 200, type: TeacherEntity })
  async updateRole(@Param('email') email: string, @Body() data: TeacherDTO) {
    return new TeacherEntity(await this._teacherService.update(email, data));
  }

  @Delete(':email')
  @ApiParam({ name: 'email', type: Number })
  @ApiResponse({ status: 200, type: TeacherEntity })
  @ApiResponse({ status: 404, description: 'Teacher not found' })
  async deleteRole(@Param('email') email: string) {
    const res = await this._teacherService.delete(email);
    if (!res) throw new NotFoundException('Teacher not found');
    return new TeacherEntity(res);
  }
}
