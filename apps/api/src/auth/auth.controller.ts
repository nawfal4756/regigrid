import { Controller, Get, Req, Res, UseGuards } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { GoogleAuthGuard } from './utils/Google.guard';
import { AuthService } from './auth.service';
import { Request, Response } from 'express';
import { Account } from './utils/Account.decorator';
import { AdminType, UserType } from 'types';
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
  async handleGoogleRedirect(@Req() req: Request, @Res() res: Response) {
    (req.session as any).deviceId = req.headers['user-agent'];
    res.redirect('http://localhost:3000/swagger');
    return { msg: 'Redirected from Google' };
  }

  @Get('protected')
  @AdminAccess([AdminType.AttendanceEdit])
  @Account(UserType.Admin)
  @UseGuards(AdminAccessGuard, AccountGuard)
  async handleRequest(@Req() req: Request) {
    return { msg: 'Authenticated', user: req.user };
  }
}
