import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AdminType, UserType } from 'types';
import { AdminAccess } from './AdminAccess.decorator';
import { AdminEntity, UserDTO } from 'src/core';

@Injectable()
export class AdminAccessGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext) {
    const adminRights = this.reflector.getAllAndOverride<AdminType[]>(
      AdminAccess,
      [context.getHandler(), context.getClass()],
    );
    const request = context.switchToHttp().getRequest();
    const user = request.user as UserDTO<AdminEntity>;
    console.log(user);
    if (!user) throw new UnauthorizedException();
    if (user.role != UserType.Admin) throw new ForbiddenException();
    if (!adminRights) return true;
    for (const right of adminRights) {
      if (user.user.role[right]) return true;
    }
    return false;
  }
}
