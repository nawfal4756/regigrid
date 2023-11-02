import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { UserDTO, UserType } from 'src/core';
import { Account } from './Account.decorator';
import { Admin, Student, Teacher } from '@prisma/client';

@Injectable()
export class AccountGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext) {
    const roles = this.reflector.get<UserType>(Account, context.getHandler());
    if (!roles) return true;
    const request = context.switchToHttp().getRequest();
    const user = request.user as UserDTO<Student | Teacher | Admin>;
    if (!user) throw new UnauthorizedException();
    if (user?.role != roles) throw new ForbiddenException();
    return true;
  }
}
