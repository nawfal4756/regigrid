import { Reflector } from '@nestjs/core';
import { AdminType } from 'types';

export const AdminAccess = Reflector.createDecorator<AdminType[]>();
// export const AdminAccess = (...roles: AdminType[]) =>
//   SetMetadata('roles', roles);
