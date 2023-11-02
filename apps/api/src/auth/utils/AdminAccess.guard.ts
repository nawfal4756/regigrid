import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AdminEntity, AdminType, UserDTO, UserType } from 'src/core';
import { AdminAccess } from './AdminAccess.decorator';

@Injectable()
export class AdminAccessGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext) {
    const adminRights = this.reflector.get<AdminType[]>(
      AdminAccess,
      context.getHandler(),
    );
    if (!adminRights) return true;
    const request = context.switchToHttp().getRequest();
    const user = request.user as UserDTO<AdminEntity>;
    if (!user) throw new UnauthorizedException();
    if (user.role != UserType.Admin) throw new ForbiddenException();
    for (const right of adminRights) {
      if (user.user.role[right]) return true;
    }
    return false;
  }
}
