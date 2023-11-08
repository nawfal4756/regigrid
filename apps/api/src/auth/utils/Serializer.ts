import { PassportSerializer } from '@nestjs/passport';
import { AuthService } from '../auth.service';
import { Injectable } from '@nestjs/common';
import { UserDTO } from 'src/core/dto';
import { Admin, Student, Teacher } from '@prisma/client';

@Injectable()
export class SessionSerializer extends PassportSerializer {
  constructor(private _authService: AuthService) {
    super();
  }

  serializeUser(user: UserDTO<Student | Teacher | Admin>, done: any) {
    done(null, user);
  }

  async deserializeUser(payload: any, done: any) {
    const user = await this._authService.validateUser(payload.user.email);

    user ? done(null, user) : done(null, null);
  }
}
