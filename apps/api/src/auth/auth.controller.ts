import { Controller, Get, Req, Res, UseGuards } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { GoogleAuthGuard } from './utils/Google.guard';
import { AuthService } from './auth.service';
import { Request, Response } from 'express';
import { Account } from './utils/Account.decorator';
import { AccountGuard } from './utils/Account.guard';
import { ConfigService } from '@nestjs/config';
import { UserDTO, UserType } from 'src/core';
import { Admin, Student, Teacher } from '@prisma/client';

@Controller('auth')
@ApiTags('auth')
export class AuthController {
  constructor(
    private _authService: AuthService,
    private _config: ConfigService,
  ) {}

  @Get('google/login')
  @UseGuards(GoogleAuthGuard)
  handleLogin() {
    return { msg: 'Login with Google' };
  }

  @Get('google/redirect')
  @UseGuards(GoogleAuthGuard)
  async handleGoogleRedirect(@Req() req: Request, @Res() res: Response) {
    (req.session as any).deviceId = req.headers['user-agent'];
    const homeUrl = this._config.get<string>('HOME_URL');
    res.redirect(homeUrl);
    return { msg: 'Redirected from Google' };
  }

  @Get('info')
  @Account(UserType.Admin)
  @UseGuards(AccountGuard)
  async handleRequest(@Req() req: Request) {
    const user = req.user as UserDTO<Student | Teacher | Admin>;
    return { email: user.user.email, name: user.user.name, role: user.role };
  }
}
