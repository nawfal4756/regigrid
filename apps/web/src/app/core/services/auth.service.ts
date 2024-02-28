import { HttpClient } from '@angular/common/http';
import { Injectable, WritableSignal, signal } from '@angular/core';
import { Router } from '@angular/router';
import { CookieService } from 'ngx-cookie-service';
import { EnvService } from './env/env.service';
import { User } from '../models';
import { connect } from 'rxjs';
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

  async logout() {
    // console.log('Logout');
    // this._cookieService.delete('connect.sid');
    // console.log('Cookie Deleted');
    // console.log('Navigated to login');
    // console.log(this.user());
    const res = await this.logoutApi();
    if (res) {
      this.router.navigate(['/login']);
    }
  }

  async logoutApi() {
    return await this._http
      .get(this.envService.apiBaseUrl + '/api/auth/logout', {
        withCredentials: true,
      })
      .toPromise();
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
