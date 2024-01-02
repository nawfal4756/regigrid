import { Injectable } from '@angular/core';
import { CookieService } from './cookie.service';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(private _cookieService: CookieService) {}

  checkLogin(): boolean {
    const token = this._cookieService.getCookie('connect.sid');
    if (!token) {
      return false;
    }
    return true;
  }
}
