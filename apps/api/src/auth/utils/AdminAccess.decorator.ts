import { Reflector } from '@nestjs/core';
import { AdminType } from 'src/core';

export const AdminAccess = Reflector.createDecorator<AdminType[]>();
