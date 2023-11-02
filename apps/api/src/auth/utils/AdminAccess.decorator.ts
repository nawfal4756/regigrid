import { Reflector } from '@nestjs/core';
import { AdminType } from 'src/core';
import { SetMetadata } from '@nestjs/common';

export const AdminAccess = Reflector.createDecorator<AdminType[]>();
// export const AdminAccess = (...roles: AdminType[]) =>
//   SetMetadata('roles', roles);
