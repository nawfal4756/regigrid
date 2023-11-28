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
import { SlotService } from './slot.service';
import { SlotDTO, SlotEntity } from 'src/core';

@Controller('slot')
// @UseGuards(AdminAccessGuard)
// @AdminAccess([AdminType.AdminRights])
@ApiTags('Slot')
// @ApiOAuth2(['email', 'profile'])
export class SlotController {
  constructor(private _slotService: SlotService) {}

  @Get(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: SlotEntity })
  @ApiResponse({ status: 404, description: 'Slot not found' })
  async getById(@Param('id', ParseIntPipe) id: number) {
    const res = await this._slotService.getById(id);
    if (res) return new SlotEntity(res);
    return new NotFoundException('Slot not found');
  }

  @Get('')
  @ApiResponse({ status: 200, type: [SlotEntity] })
  async getAll() {
    const res = await this._slotService.getAll();
    return res.map((batch) => new SlotEntity(batch));
  }

  @Post('')
  @ApiResponse({ status: 200, type: SlotEntity })
  async add(@Body() data: SlotDTO) {
    return new SlotEntity(await this._slotService.add(data));
  }

  @Put(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: SlotEntity })
  async update(@Param('id', ParseIntPipe) id: number, @Body() data: SlotDTO) {
    return new SlotEntity(await this._slotService.update(id, data));
  }

  @Delete(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: SlotEntity })
  @ApiResponse({ status: 404, description: 'Slot not found' })
  async delete(@Param('id', ParseIntPipe) id: number) {
    const res = await this._slotService.delete(id);
    if (!res) throw new NotFoundException('Slot not found');
    return new SlotEntity(res);
  }
}
