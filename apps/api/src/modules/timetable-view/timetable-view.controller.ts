import {
  Controller,
  Get,
  Req,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import { ApiOAuth2, ApiResponse, ApiTags } from '@nestjs/swagger';
import { Account } from 'src/auth/utils/Account.decorator';
import { AccountGuard } from 'src/auth/utils/Account.guard';
import { UserDTO, UserType } from 'src/core';
import { TimetableViewService } from './timetable-view.service';
import { Request } from 'express';
import { Student } from '@prisma/client';

@Controller('timetableview')
@ApiTags('Timetable View')
@ApiOAuth2(['email', 'profile'])
export class TimetableViewController {
  constructor(private _timetableViewService: TimetableViewService) {}

  @Get('')
  @ApiResponse({ status: 200 })
  @UseGuards(AccountGuard)
  @Account(UserType.Student)
  async getStudentTimetableByRollNumber(@Req() req: Request) {
    if (!req.user) {
      throw new UnauthorizedException();
    }
    const user = req.user as UserDTO<Student>;
    return await this._timetableViewService.getStudentTimetableByRollNumber(
      user.user.rollNumber,
    );
  }
}
