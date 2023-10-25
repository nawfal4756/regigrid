import { Controller, Get, UseGuards } from '@nestjs/common';
import { GoogleAuthGuard } from './utils/Guards';
import { ApiTags, ApiOAuth2 } from '@nestjs/swagger';

@Controller('auth')
@ApiTags('auth')
export class AuthController {
  @Get('google/login')
  @UseGuards(GoogleAuthGuard)
  @ApiOAuth2(['read:access'])
  handleLogin() {
    return { msg: 'Login with Google' };
  }

  @Get('google/redirect')
  @UseGuards(GoogleAuthGuard)
  @ApiOAuth2(['read:access'])
  handleGoogleRedirect() {
    return { msg: 'Redirected from Google' };
  }
}
