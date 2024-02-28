import {
  Body,
  Controller,
  Get,
  Post,
  Req,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import { ApiBody, ApiOAuth2, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CourseRegistrationService } from './course-registration.service';
import { Account } from 'src/auth/utils/Account.decorator';
import { AccountGuard } from 'src/auth/utils/Account.guard';
import { Request } from 'express';
import { Student } from '@prisma/client';
import {
  CourseRegisterationDTO,
  SettingsKey,
  UserDTO,
  UserType,
} from 'src/core';
import { SettingsService } from '../admin/settings/settings.service';

@Controller('courseregistration')
@UseGuards(AccountGuard)
@Account(UserType.Student)
@ApiTags('Course Registration')
@ApiOAuth2(['email', 'profile'])
export class CourseRegistrationController {
  constructor(
    private _courseRegistrationService: CourseRegistrationService,
    private _settingsService: SettingsService,
  ) {}

  @Get('status')
  @ApiResponse({ status: 200 })
  async getCourseInfo() {
    const res = await this._settingsService.getMultiple([
      SettingsKey.CourseRegistration,
      SettingsKey.CourseRegistrationList,
    ]);

    const keyValuePairs = {};
    for (const setting of res) {
      keyValuePairs[setting.key] = setting.value;
    }

    return keyValuePairs;
  }

  @Get('')
  @ApiResponse({ status: 200 })
  async getCourses(@Req() req: Request) {
    const user = req.user as UserDTO<Student>;
    return this._courseRegistrationService.getCourses(user.user as Student);
  }

  @Post('register')
  @ApiResponse({ status: 200 })
  @ApiBody({ type: CourseRegisterationDTO })
  async registerCourses(
    @Req() req: Request,
    @Body() data: CourseRegisterationDTO,
  ) {
    if (!req.user) {
      throw new UnauthorizedException();
    }
    const user = req.user as UserDTO<Student>;
    return this._courseRegistrationService.registerCourse(
      user.user as Student,
      data.courseCode,
    );
  }

  @Post('drop')
  @ApiResponse({ status: 200 })
  @ApiBody({ type: CourseRegisterationDTO })
  async dropCourses(@Req() req: Request, @Body() data: CourseRegisterationDTO) {
    if (!req.user) {
      throw new UnauthorizedException();
    }
    const user = req.user as UserDTO<Student>;
    return this._courseRegistrationService.dropCourse(
      user.user as Student,
      data.courseCode,
    );
  }
}
