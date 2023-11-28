import {
  Controller,
  Get,
  NotFoundException,
  Param,
  ParseIntPipe,
  UseGuards,
  Post,
  Body,
  Put,
  Delete,
} from '@nestjs/common';
import { ApiOAuth2, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { AdminAccess } from 'src/auth/utils/AdminAccess.decorator';
import { AdminAccessGuard } from 'src/auth/utils/AdminAccess.guard';
import { AdminType } from 'types';
import { CampusService } from './campus.service';
import { CampusDTO, CampusEntity } from 'src/core';

@Controller('campus')
// @UseGuards(AdminAccessGuard)
// @AdminAccess([AdminType.AdminRights])
@ApiTags('Campus')
// @ApiOAuth2(['email', 'profile'])
export class CampusController {
  constructor(private _campusService: CampusService) {}

  @Get(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: CampusEntity })
  @ApiResponse({ status: 404, description: 'Campus not found' })
  async getById(@Param('id', ParseIntPipe) id: number) {
    const res = await this._campusService.getById(id);
    if (res) return new CampusEntity(res);
    return new NotFoundException('Campus not found');
  }

  @Get('')
  @ApiResponse({ status: 200, type: [CampusEntity] })
  async getAll() {
    const res = await this._campusService.getAll();
    return res.map((batch) => new CampusEntity(batch));
  }

  @Post('')
  @ApiResponse({ status: 200, type: CampusEntity })
  async add(@Body() data: CampusDTO) {
    return new CampusEntity(await this._campusService.add(data));
  }

  @Put(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: CampusEntity })
  async update(@Param('id', ParseIntPipe) id: number, @Body() data: CampusDTO) {
    return new CampusEntity(await this._campusService.update(id, data));
  }

  @Delete(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: CampusEntity })
  @ApiResponse({ status: 404, description: 'Campus not found' })
  async delete(@Param('id', ParseIntPipe) id: number) {
    const res = await this._campusService.delete(id);
    if (!res) throw new NotFoundException('Campus not found');
    return new CampusEntity(res);
  }
}
