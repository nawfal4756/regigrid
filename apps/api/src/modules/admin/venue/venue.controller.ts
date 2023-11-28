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
import { VenueService } from './venue.service';
import { VenueDTO, VenueEntity } from 'src/core';

@Controller('venue')
// @UseGuards(AdminAccessGuard)
// @AdminAccess([AdminType.AdminRights])
@ApiTags('Venue')
// @ApiOAuth2(['email', 'profile'])
export class VenueController {
  constructor(private _venueService: VenueService) {}

  @Get(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: VenueEntity })
  @ApiResponse({ status: 404, description: 'Venue not found' })
  async getById(@Param('id', ParseIntPipe) id: number) {
    const res = await this._venueService.getById(id);
    if (res) return new VenueEntity(res);
    return new NotFoundException('Venue not found');
  }

  @Get('')
  @ApiResponse({ status: 200, type: [VenueEntity] })
  async getAll() {
    const res = await this._venueService.getAll();
    return res.map((batch) => new VenueEntity(batch));
  }

  @Post('')
  @ApiResponse({ status: 200, type: VenueEntity })
  async add(@Body() data: VenueDTO) {
    return new VenueEntity(await this._venueService.add(data));
  }

  @Put(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: VenueEntity })
  async update(@Param('id', ParseIntPipe) id: number, @Body() data: VenueDTO) {
    return new VenueEntity(await this._venueService.update(id, data));
  }

  @Delete(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: VenueEntity })
  @ApiResponse({ status: 404, description: 'Venue not found' })
  async delete(@Param('id', ParseIntPipe) id: number) {
    const res = await this._venueService.delete(id);
    if (!res) throw new NotFoundException('Venue not found');
    return new VenueEntity(res);
  }
}
