import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Account } from './Account.decorator';
import { Admin, Student, Teacher } from '@prisma/client';
import { UserDTO, UserType } from 'src/core';

@Injectable()
export class AccountGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest();
    const user = request.user as UserDTO<Student | Teacher | Admin>;
    if (!user) throw new UnauthorizedException();
    const roles = this.reflector.getAllAndOverride<UserType>(Account, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (!roles) return true;
    if (user?.role != roles) throw new ForbiddenException();
    return true;
  }
}
