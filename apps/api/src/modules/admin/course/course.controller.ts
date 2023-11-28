import {
  Controller,
  UseGuards,
  Get,
  Post,
  Put,
  Delete,
  Param,
  NotFoundException,
  Body,
} from '@nestjs/common';
import { ApiOAuth2, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { AdminAccess } from 'src/auth/utils/AdminAccess.decorator';
import { AdminAccessGuard } from 'src/auth/utils/AdminAccess.guard';
import { AdminType } from 'types';
import { CourseService } from './course.service';
import { CourseEntity, CourseDTO } from 'src/core';

@Controller('course')
// @UseGuards(AdminAccessGuard)
// @AdminAccess([AdminType.AdminRights])
@ApiTags('Course')
// @ApiOAuth2(['email', 'profile'])
export class CourseController {
  constructor(private _courseService: CourseService) {}

  @Get(':code')
  @ApiParam({ name: 'code', type: String })
  @ApiResponse({ status: 200, type: CourseEntity })
  @ApiResponse({ status: 404, description: 'Course not found' })
  async getById(@Param('code') code: string) {
    const res = await this._courseService.getById(code);
    if (res) return new CourseEntity(res);
    return new NotFoundException('Course not found');
  }

  @Get('')
  @ApiResponse({ status: 200, type: [CourseEntity] })
  async getAll() {
    const res = await this._courseService.getAll();
    return res.map((batch) => new CourseEntity(batch));
  }

  @Post('')
  @ApiResponse({ status: 200, type: CourseEntity })
  async add(@Body() data: CourseDTO) {
    return new CourseEntity(await this._courseService.add(data));
  }

  @Put(':code')
  @ApiParam({ name: 'code', type: String })
  @ApiResponse({ status: 200, type: CourseEntity })
  async update(@Param('id') code: string, @Body() data: CourseDTO) {
    return new CourseEntity(await this._courseService.update(code, data));
  }

  @Delete(':code')
  @ApiParam({ name: 'code', type: String })
  @ApiResponse({ status: 200, type: CourseEntity })
  @ApiResponse({ status: 404, description: 'Course not found' })
  async delete(@Param('code') code: string) {
    const res = await this._courseService.delete(code);
    if (!res) throw new NotFoundException('Course not found');
    return new CourseEntity(res);
  }
}
