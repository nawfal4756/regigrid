import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { EnvService } from 'src/app/core/services/env/env.service';
import { UiService } from 'src/app/core/services/ui.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent {
  homeUrl = this._env.apiBaseUrl + '/api/auth/google/login';
  constructor(
    private _env: EnvService,
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private uiService: UiService,
  ) {}

  ngOnInit() {
    if (this.router.url.includes('redirect')) {
      this.activatedRoute.queryParams.subscribe((params) => {
        if (params['success'] === 'true') {
          this.router.navigate(['/']);
        } else {
          this.uiService.showErrorToast(params['message'] || 'Login Failed');
          this.router.navigate(['/login']);
        }
      });
    }
  }
}
