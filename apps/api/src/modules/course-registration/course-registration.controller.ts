import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { ApiBody, ApiOAuth2, ApiResponse, ApiTags } from '@nestjs/swagger';
import { UserType } from 'types';
import { CourseRegistrationService } from './course-registration.service';
import { Account } from 'src/auth/utils/Account.decorator';
import { AccountGuard } from 'src/auth/utils/Account.guard';
import { Request } from 'express';
import { Student } from '@prisma/client';
import { UserDTO } from 'src/core';

@Controller('courseregistration')
@UseGuards(AccountGuard)
@Account(UserType.Student)
@ApiTags('Course Registration')
@ApiOAuth2(['email', 'profile'])
export class CourseRegistrationController {
  constructor(private _courseRegistrationService: CourseRegistrationService) {}

  @Get('')
  @ApiResponse({ status: 200 })
  async getCourses(@Req() req: Request) {
    const user = req.user as UserDTO<Student>;
    return this._courseRegistrationService.getCourses(user.user as Student);
  }

  @Post('register')
  @ApiResponse({ status: 200 })
  @ApiBody({ type: [String] })
  async registerCourses(@Req() req: Request, @Body() courseCodes: string[]) {
    const user = req.user as UserDTO<Student>;
    return this._courseRegistrationService.registerCourse(
      user.user as Student,
      courseCodes,
    );
  }
}
