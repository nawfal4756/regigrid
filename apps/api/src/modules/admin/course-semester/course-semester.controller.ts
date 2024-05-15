import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { CourseSemesterService } from './course-semester.service';
import {
  CourseSemesterAddDTO,
  CourseSemesterEntity,
  UserDTO,
  AdminType,
} from 'src/core';
import {
  ApiBody,
  ApiOAuth2,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { Admin } from '@prisma/client';
import { Request } from 'express';
import { AdminAccessGuard } from 'src/auth/utils/AdminAccess.guard';
import { AdminAccess } from 'src/auth/utils/AdminAccess.decorator';

@Controller('coursesemester')
@UseGuards(AdminAccessGuard)
@AdminAccess([AdminType.AdminRights])
@ApiTags('Course Semester')
@ApiOAuth2(['email', 'profile'])
export class CourseSemesterController {
  constructor(private _courseSemesterService: CourseSemesterService) {}

  @Get(':domainShortForm')
  @ApiParam({ name: 'domainShortForm', type: String })
  @ApiResponse({ status: 200, type: [CourseSemesterEntity] })
  async getAllByDomain(
    @Req() req: Request,
    @Param('domainShortForm') domainShortForm: string,
  ) {
    const user = req.user as UserDTO<Admin>;
    const items = await this._courseSemesterService.getAll(
      user.user as Admin,
      domainShortForm,
    );

    return items.map((item) => new CourseSemesterEntity(item));
  }

  @Get('')
  @ApiParam({ name: 'domainShortForm', type: String })
  @ApiResponse({ status: 200, type: [CourseSemesterEntity] })
  async getAll() {
    const items = await this._courseSemesterService.getBySemesterId();

    return items.map((item) => new CourseSemesterEntity(item));
  }

  @Post('')
  @ApiResponse({ status: 200, type: CourseSemesterEntity })
  @ApiBody({ type: CourseSemesterAddDTO })
  async add(@Req() req: Request, @Body() data: CourseSemesterAddDTO) {
    const user = req.user as UserDTO<Admin>;
    const item = await this._courseSemesterService.add(
      data,
      user.user as Admin,
    );

    return new CourseSemesterEntity(item);
  }

  @Delete(':courseCode')
  @ApiParam({ name: 'courseCode', type: String })
  @ApiResponse({ status: 200, type: CourseSemesterEntity })
  @ApiResponse({ status: 404, description: 'Course Semester not found' })
  async delete(@Req() req: Request, @Param('courseCode') courseCode: string) {
    const user = req.user as UserDTO<Admin>;
    const item = await this._courseSemesterService.delete(
      courseCode,
      user.user as Admin,
    );

    return new CourseSemesterEntity(item);
  }
}
