import { Reflector } from '@nestjs/core';
import { UserType } from 'src/core';

export const Account = Reflector.createDecorator<UserType>();
