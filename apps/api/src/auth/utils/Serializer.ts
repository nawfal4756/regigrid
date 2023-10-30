import { PassportSerializer } from '@nestjs/passport';
import { AuthService } from '../auth.service';
import { Injectable } from '@nestjs/common';

@Injectable()
export class SessionSerializer extends PassportSerializer {
  constructor(private _authService: AuthService) {
    super();
  }

  serializeUser(user: any, done: any) {
    done(null, user);
  }

  async deserializeUser(payload: any, done: any) {
    const user = await this._authService.validateUser(payload.user.email);

    user ? done(null, user) : done(null, null);
  }
}
