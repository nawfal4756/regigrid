import {
  Controller,
  UseGuards,
  Param,
  ParseIntPipe,
  Body,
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
import { BatchService } from './batch.service';
import { BatchDTO, BatchEntity } from 'src/core';

@Controller('batch')
// @UseGuards(AdminAccessGuard)
// @AdminAccess([AdminType.AdminRights])
@ApiTags('Batch')
// @ApiOAuth2(['email', 'profile'])
export class BatchController {
  constructor(private _batchService: BatchService) {}

  @Get(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: BatchEntity })
  @ApiResponse({ status: 404, description: 'Batch not found' })
  async getById(@Param('id', ParseIntPipe) id: number) {
    const res = await this._batchService.getById(id);
    if (res) return new BatchEntity(res);
    return new NotFoundException('Batch not found');
  }

  @Get('')
  @ApiResponse({ status: 200, type: [BatchEntity] })
  async getAll() {
    const res = await this._batchService.getAll();
    return res.map((batch) => new BatchEntity(batch));
  }

  @Post('')
  @ApiResponse({ status: 200, type: BatchEntity })
  async add(@Body() data: BatchDTO) {
    return new BatchEntity(await this._batchService.add(data));
  }

  @Put(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: BatchEntity })
  async update(@Param('id', ParseIntPipe) id: number, @Body() data: BatchDTO) {
    return new BatchEntity(await this._batchService.update(id, data));
  }

  @Delete(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: BatchEntity })
  @ApiResponse({ status: 404, description: 'Batch not found' })
  async delete(@Param('id', ParseIntPipe) id: number) {
    const res = await this._batchService.delete(id);
    if (!res) throw new NotFoundException('Batch not found');
    return new BatchEntity(res);
  }
}
