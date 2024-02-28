import {
  Controller,
  Get,
  HttpException,
  Req,
  Res,
  UseFilters,
  UseGuards,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { GoogleAuthGuard } from './utils/Google.guard';
import { AuthService } from './auth.service';
import { Request, Response } from 'express';
import { AccountGuard } from './utils/Account.guard';
import { ConfigService } from '@nestjs/config';
import { UserDTO } from 'src/core';
import { Admin, Student, Teacher } from '@prisma/client';
import { UnauthorizedExceptionFilter } from './utils/UnauthorizedExceptionFilter';

@Controller('auth')
@ApiTags('auth')
@UseFilters(new UnauthorizedExceptionFilter(new ConfigService()))
export class AuthController {
  homeUrl = this._config.get<string>('HOME_URL');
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
    console.log('Redirected from Google');
    (req.session as any).deviceId = req.headers['user-agent'];
    res.redirect(
      `${this.homeUrl}/login/redirect?success=true&message=Logged in with Google`,
    );
    return { msg: 'Redirected from Google' };
  }

  @Get('logout')
  async logout(@Req() req: Request, @Res() res: Response) {
    req.logOut(() => {});
    res.clearCookie('connect.sid', { path: '/' });
    req.session.destroy((err) => {
      if (err) {
        throw new HttpException('Failed to logout', 500);
      }
      // res.header('Access-Control-Allow-Origin', `${this.homeUrl}`);
      // res.redirect(`${this.homeUrl}/login`);
      res.send({ msg: 'Logged out' });
    });
  }

  @Get('info')
  @UseGuards(AccountGuard)
  async handleRequest(@Req() req: Request) {
    const user = req.user as UserDTO<Student | Teacher | Admin>;
    return { email: user.user.email, name: user.user.name, role: user.role };
  }
}
