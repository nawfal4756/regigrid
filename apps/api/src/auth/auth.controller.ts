import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { GoogleAuthGuard } from './utils/GoogleGuard';
import { AuthService } from './auth.service';
import { Request } from 'express';
import { createClient } from 'redis';
import RedisStore from 'connect-redis';

@Controller('auth')
@ApiTags('auth')
export class AuthController {
  redisStore: RedisStore;
  constructor(private _authService: AuthService) {
    const redisClient = createClient();
    redisClient.connect();

    this.redisStore = new RedisStore({ client: redisClient });
  }

  @Get('google/login')
  @UseGuards(GoogleAuthGuard)
  handleLogin() {
    return { msg: 'Login with Google' };
  }

  @Get('google/redirect')
  @UseGuards(GoogleAuthGuard)
  async handleGoogleRedirect() {
    return { msg: 'Redirected from Google' };
  }

  @Get('protected')
  async handleRequest(@Req() req: Request) {
    this.redisStore.all((err, sessions) => {
      console.log(sessions);
    });
    if (req.user) {
      return { msg: 'Authenticated' };
    }
    return { msg: 'Not Authenticated' };
  }
}
