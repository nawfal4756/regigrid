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
  Req,
  UnauthorizedException,
} from '@nestjs/common';
import { ApiOAuth2, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { AdminAccess } from 'src/auth/utils/AdminAccess.decorator';
import { AdminAccessGuard } from 'src/auth/utils/AdminAccess.guard';
import { VenueService } from './venue.service';
import { VenueDTO, VenueEntity, AdminType, UserDTO } from 'src/core';
import { Request } from 'express';
import { Admin } from '@prisma/client';

@Controller('venue')
@UseGuards(AdminAccessGuard)
@AdminAccess([AdminType.AdminRights])
@ApiTags('Venue')
@ApiOAuth2(['email', 'profile'])
export class VenueController {
  constructor(private _venueService: VenueService) {}

  @Get('campus')
  @ApiResponse({ status: 200, type: [VenueEntity] })
  async getByCampusId(@Req() req: Request) {
    if (!req.user) throw new UnauthorizedException('Unauthorized');
    const user = req.user as UserDTO<Admin>;
    const res = await this._venueService.getByCampusId(user.user.campusId);
    return res.map((venue) => new VenueEntity(venue));
  }

  @Get('')
  @ApiResponse({ status: 200, type: [VenueEntity] })
  async getAll() {
    const res = await this._venueService.getAll();
    return res.map((batch) => new VenueEntity(batch));
  }

  @Get(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: VenueEntity })
  @ApiResponse({ status: 404, description: 'Venue not found' })
  async getById(@Param('id', ParseIntPipe) id: number) {
    const res = await this._venueService.getById(id);
    if (res) return new VenueEntity(res);
    return new NotFoundException('Venue not found');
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
