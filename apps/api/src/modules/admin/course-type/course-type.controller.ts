import {
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  ParseIntPipe,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { CourseTypeService } from './course-type.service';
import {
  ApiBody,
  ApiOAuth2,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { CourseTypeDTO, CourseTypeEntity } from 'src/core';
import { AdminAccessGuard } from 'src/auth/utils/AdminAccess.guard';
import { AdminType } from 'types';
import { AdminAccess } from 'src/auth/utils/AdminAccess.decorator';

@Controller('coursetype')
// @UseGuards(AdminAccessGuard)
// @AdminAccess([AdminType.AdminRights])
@ApiTags('Course Type')
// @ApiOAuth2(['email', 'profile'])
export class CourseTypeController {
  constructor(private _courseTypeService: CourseTypeService) {}

  @Get(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: CourseTypeEntity })
  @ApiResponse({ status: 404, description: 'Course Type not found' })
  async getById(@Param('id', ParseIntPipe) id: number) {
    const res = await this._courseTypeService.getById(id);
    if (res) return new CourseTypeEntity(res);
    return new NotFoundException('Course Type not found');
  }

  @Get('')
  @ApiResponse({ status: 200, type: [CourseTypeEntity] })
  async getAll() {
    const res = await this._courseTypeService.getAll();
    return res.map((batch) => new CourseTypeEntity(batch));
  }

  @Post('')
  @ApiResponse({ status: 200, type: CourseTypeEntity })
  @ApiBody({ type: CourseTypeDTO })
  async add(@Body() data: CourseTypeDTO) {
    return new CourseTypeEntity(await this._courseTypeService.add(data));
  }

  @Put(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: CourseTypeDTO })
  @ApiResponse({ status: 200, type: CourseTypeEntity })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: CourseTypeDTO,
  ) {
    return new CourseTypeEntity(await this._courseTypeService.update(id, data));
  }

  @Delete(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: CourseTypeEntity })
  @ApiResponse({ status: 404, description: 'Day not found' })
  async delete(@Param('id', ParseIntPipe) id: number) {
    const res = await this._courseTypeService.delete(id);
    if (!res) throw new NotFoundException('Day not found');
    return new CourseTypeEntity(res);
  }
}
