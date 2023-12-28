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
import { AdminType } from 'types';
import { StudyPlanService } from './study-plan.service';
import { StudyPlanDTO, StudyPlanEntity } from 'src/core';

@Controller('studyplan')
// @UseGuards(AdminAccessGuard)
// @AdminAccess([AdminType.AdminRights])
@ApiTags('Study Plan')
// @ApiOAuth2(['email', 'profile'])
export class StudyPlanController {
  constructor(private _studyPlanService: StudyPlanService) {}

  @Get('')
  @ApiResponse({ status: 200, type: [StudyPlanEntity] })
  async getAll() {
    const items = await this._studyPlanService.getAll();
    return items.map((item) => new StudyPlanEntity(item));
  }

  @Get(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: StudyPlanEntity })
  @ApiResponse({ status: 404, description: 'Study Plan not found' })
  async getById(@Param('id', ParseIntPipe) id: number) {
    const item = await this._studyPlanService.getById(id);
    if (item) return new StudyPlanEntity(item);
    return new NotFoundException('Study Plan not found');
  }

  @Post('')
  @ApiResponse({ status: 200, type: StudyPlanEntity })
  @ApiBody({ type: StudyPlanDTO })
  async add(@Body() data: StudyPlanDTO) {
    return new StudyPlanEntity(await this._studyPlanService.add(data));
  }

  @Put(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: StudyPlanDTO })
  @ApiResponse({ status: 200, type: StudyPlanEntity })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: StudyPlanDTO,
  ) {
    return new StudyPlanEntity(await this._studyPlanService.update(id, data));
  }

  @Delete(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: StudyPlanEntity })
  @ApiResponse({ status: 404, description: 'Study Plan not found' })
  async delete(@Param('id', ParseIntPipe) id: number) {
    const res = await this._studyPlanService.delete(id);
    if (!res) throw new NotFoundException('Study Plan not found');
    return new StudyPlanEntity(res);
  }
}
