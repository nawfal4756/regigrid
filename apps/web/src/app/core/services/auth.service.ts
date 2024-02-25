import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { CookieService } from 'ngx-cookie-service';
@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(private _cookieService: CookieService, private router: Router) {}

  checkLogin(): boolean {
    const token = this._cookieService.check('connect.sid');
    if (!token) {
      return false;
    }
    return true;
  }

  logout(): void {
    this._cookieService.delete('connect.sid');
    this.router.navigate(['/login']);
  }
}
