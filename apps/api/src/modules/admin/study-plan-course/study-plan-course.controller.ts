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
import {
  ApiBody,
  ApiOAuth2,
  ApiParam,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { AdminAccess } from 'src/auth/utils/AdminAccess.decorator';
import { AdminAccessGuard } from 'src/auth/utils/AdminAccess.guard';
import { AdminType } from 'types';
import { StudyPlanCourseService } from './study-plan-course.service';
import { StudyPlanCourseDTO, StudyPlanCourseEntity } from 'src/core';

@Controller('studyplancourse')
// @UseGuards(AdminAccessGuard)
// @AdminAccess([AdminType.AdminRights])
@ApiTags('Study Plan Course')
// @ApiOAuth2(['email', 'profile'])
export class StudyPlanCourseController {
  constructor(private _studyPlanCourseService: StudyPlanCourseService) {}

  @Get('')
  @ApiResponse({ status: 200, type: [StudyPlanCourseEntity] })
  async getAll() {
    const items = await this._studyPlanCourseService.getAll();
    return items.map((item) => new StudyPlanCourseEntity(item));
  }

  @Get(':studyPlanId')
  @ApiParam({ name: 'studyPlanId', type: Number })
  @ApiResponse({ status: 200, type: [StudyPlanCourseEntity] })
  @ApiResponse({ status: 404, description: 'Study Plan not found' })
  async getById(@Param('studyPlanId', ParseIntPipe) studyPlanId: number) {
    const items = await this._studyPlanCourseService.getById(studyPlanId);
    if (items) return items.map((item) => new StudyPlanCourseEntity(item));
    return new NotFoundException('Study Plan not found');
  }

  @Post('')
  @ApiResponse({ status: 201, type: StudyPlanCourseEntity })
  @ApiBody({ type: StudyPlanCourseDTO })
  async add(@Body() data: StudyPlanCourseDTO) {
    return new StudyPlanCourseEntity(
      await this._studyPlanCourseService.add(data),
    );
  }

  @Delete('studyplan/:studyPlanId/course/:courseId')
  @ApiParam({ name: 'studyPlanId', type: Number })
  @ApiParam({ name: 'courseId', type: String })
  @ApiResponse({ status: 200, type: StudyPlanCourseEntity })
  async delete(
    @Param('studyPlanId', ParseIntPipe) studyPlanId: number,
    @Param('courseId') courseId: string,
  ) {
    return new StudyPlanCourseEntity(
      await this._studyPlanCourseService.delete(studyPlanId, courseId),
    );
  }

  @Delete('studyplan/:studyPlanId')
  @ApiParam({ name: 'studyPlanId', type: Number })
  @ApiQuery({ name: 'courseIds', type: [String] })
  @ApiResponse({ status: 200, type: StudyPlanCourseEntity })
  async deleteMany(
    @Param('studyPlanId', ParseIntPipe) studyPlanId: number,
    @Query('courseIds') courseIds: string[],
  ) {
    return await this._studyPlanCourseService.deleteMany(
      studyPlanId,
      courseIds,
    );
  }
}
