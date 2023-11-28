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
import { ApiOAuth2, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { AdminAccess } from 'src/auth/utils/AdminAccess.decorator';
import { AdminAccessGuard } from 'src/auth/utils/AdminAccess.guard';
import { AdminType } from 'types';
import { DayService } from './day.service';
import { DayDTO, DayEntity } from 'src/core';

@Controller('day')
// @UseGuards(AdminAccessGuard)
// @AdminAccess([AdminType.AdminRights])
@ApiTags('Day')
// @ApiOAuth2(['email', 'profile'])
export class DayController {
  constructor(private _dayService: DayService) {}

  @Get(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: DayEntity })
  @ApiResponse({ status: 404, description: 'Day not found' })
  async getById(@Param('id', ParseIntPipe) id: number) {
    const res = await this._dayService.getById(id);
    if (res) return new DayEntity(res);
    return new NotFoundException('Day not found');
  }

  @Get('')
  @ApiResponse({ status: 200, type: [DayEntity] })
  async getAll() {
    const res = await this._dayService.getAll();
    return res.map((batch) => new DayEntity(batch));
  }

  @Post('')
  @ApiResponse({ status: 200, type: DayEntity })
  async add(@Body() data: DayDTO) {
    return new DayEntity(await this._dayService.add(data));
  }

  @Put(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: DayEntity })
  async update(@Param('id', ParseIntPipe) id: number, @Body() data: DayDTO) {
    return new DayEntity(await this._dayService.update(id, data));
  }

  @Delete(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: DayEntity })
  @ApiResponse({ status: 404, description: 'Day not found' })
  async delete(@Param('id', ParseIntPipe) id: number) {
    const res = await this._dayService.delete(id);
    if (!res) throw new NotFoundException('Day not found');
    return new DayEntity(res);
  }
}
