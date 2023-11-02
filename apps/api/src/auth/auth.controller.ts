import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { GoogleAuthGuard } from './utils/Google.guard';
import { AuthService } from './auth.service';
import { Request } from 'express';
import { Account } from './utils/Account.decorator';
import { AdminType, UserType } from 'src/core';
import { AccountGuard } from './utils/Account.guard';
import { AdminAccessGuard } from './utils/AdminAccess.guard';
import { AdminAccess } from './utils/AdminAccess.decorator';

@Controller('auth')
@ApiTags('auth')
export class AuthController {
  constructor(private _authService: AuthService) {}

  @Get('google/login')
  @UseGuards(GoogleAuthGuard)
  handleLogin() {
    return { msg: 'Login with Google' };
  }

  @Get('google/redirect')
  @UseGuards(GoogleAuthGuard)
  async handleGoogleRedirect(@Req() req: Request) {
    (req.session as any).deviceId = req.headers['user-agent'];
    return { msg: 'Redirected from Google' };
  }

  @Get('protected')
  @AdminAccess([AdminType.AttendanceEdit, AdminType.CourseRegistrationRights])
  @Account(UserType.Admin)
  @UseGuards(AdminAccessGuard, AccountGuard)
  async handleRequest(@Req() req: Request) {
    return { msg: 'Authenticated', user: req.user };
  }
}
