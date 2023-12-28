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
} from '@nestjs/common';
import { ApiOAuth2, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { AdminAccess } from 'src/auth/utils/AdminAccess.decorator';
import { AdminAccessGuard } from 'src/auth/utils/AdminAccess.guard';
import { AdminType } from 'types';
import { DomainService } from './domain.service';
import { DomainDTO, DomainEntity } from 'src/core';

@Controller('domain')
// @UseGuards(AdminAccessGuard)
// @AdminAccess([AdminType.AdminRights])
@ApiTags('Domain')
// @ApiOAuth2(['email', 'profile'])
export class DomainController {
  constructor(private _domainService: DomainService) {}

  @Get(':code')
  @ApiParam({ name: 'code', type: String })
  @ApiResponse({ status: 200, type: DomainEntity })
  @ApiResponse({ status: 404, description: 'Domain not found' })
  async getById(@Param('code') code: string) {
    const res = await this._domainService.getById(code);
    if (res) return new DomainEntity(res);
    return new NotFoundException('Domain not found');
  }

  @Get('')
  @ApiResponse({ status: 200, type: [DomainEntity] })
  async getAll() {
    const res = await this._domainService.getAll();
    return res.map((batch) => new DomainEntity(batch));
  }

  @Post('')
  @ApiResponse({ status: 200, type: DomainEntity })
  async add(@Body() data: DomainDTO) {
    return new DomainEntity(await this._domainService.add(data));
  }

  @Put(':code')
  @ApiParam({ name: 'code', type: String })
  @ApiResponse({ status: 200, type: DomainEntity })
  async update(@Param('code') code: string, @Body() data: DomainDTO) {
    return new DomainEntity(await this._domainService.update(code, data));
  }

  @Delete(':code')
  @ApiParam({ name: 'code', type: String })
  @ApiResponse({ status: 200, type: DomainEntity })
  @ApiResponse({ status: 404, description: 'Domain not found' })
  async delete(@Param('code') code: string) {
    const res = await this._domainService.delete(code);
    if (!res) throw new NotFoundException('Domain not found');
    return new DomainEntity(res);
  }
}
