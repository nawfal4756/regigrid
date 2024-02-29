import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import { ApiBody, ApiOAuth2, ApiResponse, ApiTags } from '@nestjs/swagger';
import { Account } from 'src/auth/utils/Account.decorator';
import { AccountGuard } from 'src/auth/utils/Account.guard';
import {
  CourseExchangeGenerateDTO,
  CourseExchangeRecieveDTO,
  UserDTO,
  UserType,
} from 'src/core';
import { CourseExchangeService } from './course-exchange.service';
import { Request } from 'express';
import { Student } from '@prisma/client';

@Controller('courseexchange')
@UseGuards(AccountGuard)
@Account(UserType.Student)
@ApiTags('Course Exchange')
@ApiOAuth2(['email', 'profile'])
export class CourseExchangeController {
  constructor(private _courseExchangeService: CourseExchangeService) {}

  @Post('generatekey')
  @ApiResponse({ status: 201, description: 'Key generated successfully' })
  @ApiBody({ type: CourseExchangeGenerateDTO })
  async generateKey(
    @Req() req: Request,
    @Body() data: CourseExchangeGenerateDTO,
  ) {
    const user = req.user as UserDTO<Student>;
    return await this._courseExchangeService.generateExchangeKey(
      user.user as Student,
      data,
    );
  }

  @Post('exchange')
  @ApiResponse({ status: 200, description: 'Course exchanged successfully' })
  @ApiBody({ type: CourseExchangeRecieveDTO })
  async exchangeCourse(
    @Req() req: Request,
    @Body() data: CourseExchangeRecieveDTO,
  ) {
    const user = req.user as UserDTO<Student>;
    return await this._courseExchangeService.exchangeCourse(
      user.user as Student,
      data.key,
    );
  }
}
