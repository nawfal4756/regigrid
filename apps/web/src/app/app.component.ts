import { Component } from '@angular/core';
import { AuthService } from './core/services/auth.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  title = 'web';
  res: any;

  constructor(private _authService: AuthService) {}

  checkLogin() {
    return this._authService.checkLogin();
  }
}
