import { Component } from '@angular/core';
import { EnvService } from 'src/app/core/services/env/env.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent {
  homeUrl = this._env.apiBaseUrl + '/api/auth/google/login';
  constructor(private _env: EnvService) {}
}
