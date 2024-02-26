import { PassportStrategy } from '@nestjs/passport';
import { Profile, Strategy } from 'passport-google-oauth20';
import { ConfigService } from '@nestjs/config';
import { Injectable } from '@nestjs/common';
import { AuthService } from '../auth.service';

@Injectable()
export class GoogleStrategy extends PassportStrategy(Strategy) {
  constructor(
    private _configService: ConfigService,
    private _authService: AuthService,
  ) {
    super({
      clientID: _configService.get('GOOGLE_CLIENT_ID'),
      clientSecret: _configService.get('GOOGLE_CLIENT_SECRET'),
      callbackURL: _configService.get('GOOGLE_CALLBACK_URL'),
      scope: ['profile', 'email'],
    });
  }

  async validate(accessToken: string, refreshToken: string, profile: Profile) {
    try {
      const user = await this._authService.validateUser(
        profile?.emails[0].value,
      );
      return user;
    } catch (error) {
      throw error;
    }
  }
}
