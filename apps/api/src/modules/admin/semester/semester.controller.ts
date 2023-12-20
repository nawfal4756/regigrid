import {
  Controller,
  UseGuards,
  Get,
  Post,
  Put,
  Delete,
  Param,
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
import { AdminAccess } from 'src/auth/utils/AdminAccess.decorator';
import { AdminAccessGuard } from 'src/auth/utils/AdminAccess.guard';
import { AdminType } from 'types';
import { SemesterService } from './semester.service';
import { SemesterDTO, SemesterEntity } from 'src/core';

@Controller('semester')
// @UseGuards(AdminAccessGuard)
// @AdminAccess([AdminType.AdminRights])
@ApiTags('Semester')
// @ApiOAuth2(['email', 'profile'])
export class SemesterController {
  constructor(private _semesterService: SemesterService) {}

  @Get('')
  @ApiResponse({ status: 200, type: [SemesterEntity] })
  async getAllRoles(): Promise<SemesterEntity[]> {
    const items = await this._semesterService.getAll();
    return items.map((item) => new SemesterEntity(item));
  }

  @Get(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 404, description: 'Role not found' })
  @ApiResponse({ status: 200, type: SemesterEntity })
  async getRoleById(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<SemesterDTO> {
    const res = await this._semesterService.getById(id);
    if (!res) throw new NotFoundException('Role not found');
    return new SemesterEntity(res);
  }

  @Post('')
  @ApiBody({ type: SemesterDTO })
  @ApiResponse({ status: 200, type: SemesterEntity })
  async addRole(@Body() data: SemesterDTO) {
    return new SemesterEntity(await this._semesterService.add(data));
  }

  @Put(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: SemesterDTO })
  @ApiResponse({ status: 200, type: SemesterEntity })
  async updateRole(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: SemesterDTO,
  ) {
    return new SemesterEntity(await this._semesterService.update(id, data));
  }

  @Delete(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: SemesterEntity })
  @ApiResponse({ status: 404, description: 'Role not found' })
  async deleteRole(@Param('id', ParseIntPipe) id: number) {
    const res = await this._semesterService.delete(id);
    if (!res) throw new NotFoundException('Role not found');
    return new SemesterEntity(res);
  }
}
