import { UseGuards, applyDecorators } from '@nestjs/common';
import { AdminAccess } from 'src/auth/utils/AdminAccess.decorator';
import { AdminAccessGuard } from 'src/auth/utils/AdminAccess.guard';
import { AdminType } from 'src/core';

export function AdminApply(...roles: AdminType[]) {
  return applyDecorators(AdminAccess(roles), UseGuards(AdminAccessGuard));
}
