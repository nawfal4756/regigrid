import {
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  ParseIntPipe,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { StudyPlanElectiveService } from './study-plan-elective.service';
import {
  ApiBody,
  ApiOAuth2,
  ApiParam,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { StudyPlanElectiveDTO, StudyPlanElectiveEntity } from 'src/core';
import { AdminAccess } from 'src/auth/utils/AdminAccess.decorator';
import { AdminAccessGuard } from 'src/auth/utils/AdminAccess.guard';
import { AdminType } from 'types';

@Controller('studyplanelective')
// @UseGuards(AdminAccessGuard)
// @AdminAccess([AdminType.AdminRights])
@ApiTags('Study Plan Elective')
// @ApiOAuth2(['email', 'profile'])
export class StudyPlanElectiveController {
  constructor(private _studyPlanElectiveService: StudyPlanElectiveService) {}

  @Get('')
  @ApiResponse({ status: 200, type: [StudyPlanElectiveEntity] })
  async getAll() {
    const items = await this._studyPlanElectiveService.getAll();
    return items.map((item) => new StudyPlanElectiveEntity(item));
  }

  @Get(':studyPlanId')
  @ApiParam({ name: 'studyPlanId', type: Number })
  @ApiResponse({ status: 200, type: [StudyPlanElectiveEntity] })
  @ApiResponse({ status: 404, description: 'Study Plan not found' })
  async getById(@Param('studyPlanId', ParseIntPipe) studyPlanId: number) {
    const items = await this._studyPlanElectiveService.getById(studyPlanId);
    if (items) return items.map((item) => new StudyPlanElectiveEntity(item));
    return new NotFoundException('Study Plan not found');
  }

  @Post('')
  @ApiResponse({ status: 201, type: StudyPlanElectiveEntity })
  @ApiBody({ type: StudyPlanElectiveDTO })
  async add(@Body() data: StudyPlanElectiveDTO) {
    return new StudyPlanElectiveEntity(
      await this._studyPlanElectiveService.add(data),
    );
  }

  @Delete('studyplan/:studyPlanId/coursetype/:courseTypeId')
  @ApiParam({ name: 'studyPlanId', type: Number })
  @ApiParam({ name: 'courseId', type: String })
  @ApiResponse({ status: 200, type: StudyPlanElectiveEntity })
  async delete(
    @Param('studyPlanId', ParseIntPipe) studyPlanId: number,
    @Param('courseTypeId', ParseIntPipe) courseTypeId: number,
  ) {
    return new StudyPlanElectiveEntity(
      await this._studyPlanElectiveService.delete(studyPlanId, courseTypeId),
    );
  }

  @Delete('studyplan/:studyPlanId')
  @ApiParam({ name: 'studyPlanId', type: Number })
  @ApiQuery({ name: 'courseTypeIds', type: [Number] })
  @ApiResponse({ status: 200, type: StudyPlanElectiveEntity })
  async deleteMany(
    @Param('studyPlanId', ParseIntPipe) studyPlanId: number,
    @Query('courseTypeIds') courseTypeIds: number[],
  ) {
    return await this._studyPlanElectiveService.deleteMany(
      studyPlanId,
      courseTypeIds,
    );
  }
}
