import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const pageGuard: CanActivateFn = (route, state): boolean => {
  const check = inject(AuthService).checkLogin();
  if (!check) {
    inject(Router).navigate(['/login']);
  }
  return check;
};
