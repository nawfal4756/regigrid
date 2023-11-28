import {
  Controller,
  UseGuards,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  NotFoundException,
  ParseIntPipe,
} from '@nestjs/common';
import { ApiOAuth2, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { AdminAccess } from 'src/auth/utils/AdminAccess.decorator';
import { AdminAccessGuard } from 'src/auth/utils/AdminAccess.guard';
import { AdminType } from 'types';
import { CityService } from './city.service';
import { CityDTO, CityEntity } from 'src/core';

@Controller('city')
// @UseGuards(AdminAccessGuard)
// @AdminAccess([AdminType.AdminRights])
@ApiTags('City')
// @ApiOAuth2(['email', 'profile'])
export class CityController {
  constructor(private _cityService: CityService) {}

  @Get(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: CityEntity })
  @ApiResponse({ status: 404, description: 'City not found' })
  async getById(@Param('id', ParseIntPipe) id: number) {
    const res = await this._cityService.getById(id);
    if (res) return new CityEntity(res);
    return new NotFoundException('City not found');
  }

  @Get('')
  @ApiResponse({ status: 200, type: [CityEntity] })
  async getAll() {
    const res = await this._cityService.getAll();
    return res.map((batch) => new CityEntity(batch));
  }

  @Post('')
  @ApiResponse({ status: 200, type: CityEntity })
  async add(@Body() data: CityDTO) {
    return new CityEntity(await this._cityService.add(data));
  }

  @Put(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: CityEntity })
  async update(@Param('id', ParseIntPipe) id: number, @Body() data: CityDTO) {
    return new CityEntity(await this._cityService.update(id, data));
  }

  @Delete(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: CityEntity })
  @ApiResponse({ status: 404, description: 'City not found' })
  async delete(@Param('id', ParseIntPipe) id: number) {
    const res = await this._cityService.delete(id);
    if (!res) throw new NotFoundException('City not found');
    return new CityEntity(res);
  }
}
