import { HttpClient } from '@angular/common/http';
import { Injectable, WritableSignal, signal } from '@angular/core';
import { Router } from '@angular/router';
import { CookieService } from 'ngx-cookie-service';
import { EnvService } from './env/env.service';
import { User } from '../models';
@Injectable({
  providedIn: 'root',
})
export class AuthService {
  user: WritableSignal<User> = signal<User>(new User());
  constructor(
    private _cookieService: CookieService,
    private router: Router,
    private _http: HttpClient,
    private envService: EnvService,
  ) {}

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

  async getUserInfo() {
    return await this._http
      .get(this.envService.apiBaseUrl + '/api/auth/info', {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }
}
