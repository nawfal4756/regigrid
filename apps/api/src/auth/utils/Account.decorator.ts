import { Reflector } from '@nestjs/core';
import { UserType } from 'types';

export const Account = Reflector.createDecorator<UserType>();
