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
import {
  ApiBody,
  ApiOAuth2,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { AdminAccess } from 'src/auth/utils/AdminAccess.decorator';
import { AdminAccessGuard } from 'src/auth/utils/AdminAccess.guard';
import { AdminType, SectionDTO, SectionEntity } from 'src/core';
import { SectionService } from './section.service';

@Controller('section')
// @UseGuards(AdminAccessGuard)
// @AdminAccess([AdminType.AdminRights])
@ApiTags('Section')
// @ApiOAuth2(['email', 'profile'])
export class SectionController {
  constructor(private _sectionService: SectionService) {}

  @Get('')
  @ApiResponse({ status: 200, type: [SectionEntity] })
  async getAll(): Promise<SectionEntity[]> {
    const items = await this._sectionService.getAll();
    return items.map((item) => new SectionEntity(item));
  }

  @Get(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 404, description: 'Section not found' })
  @ApiResponse({ status: 200, type: SectionEntity })
  async getById(@Param('id', ParseIntPipe) id: number) {
    const res = await this._sectionService.getById(id);
    if (!res) throw new NotFoundException('Section not found');
    return new SectionEntity(res);
  }

  @Get('coursesemester/:id')
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({
    status: 404,
    description: 'No Section found with this Course Semester ID',
  })
  @ApiResponse({ status: 200, type: [SectionEntity] })
  async getByCourseSemesterId(@Param('id', ParseIntPipe) id: number) {
    const res = await this._sectionService.getByCourseSemesterId(id);
    if (!res)
      throw new NotFoundException(
        'No Section found with this Course Semester ID',
      );
    return res.map((item) => new SectionEntity(item));
  }

  @Post('')
  @ApiBody({ type: SectionDTO })
  @ApiResponse({ status: 200, type: SectionEntity })
  async add(@Body() data: SectionDTO) {
    return new SectionEntity(await this._sectionService.add(data));
  }

  @Put(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: SectionDTO })
  @ApiResponse({ status: 200, type: SectionEntity })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: SectionDTO,
  ) {
    return new SectionEntity(await this._sectionService.update(id, data));
  }

  @Delete(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: SectionEntity })
  @ApiResponse({ status: 404, description: 'Section not found' })
  async delete(@Param('id', ParseIntPipe) id: number) {
    const res = await this._sectionService.delete(id);
    if (!res) throw new NotFoundException('Section not found');
    return new SectionEntity(res);
  }
}
