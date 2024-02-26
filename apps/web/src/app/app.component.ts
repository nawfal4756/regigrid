import { Component, effect } from '@angular/core';
import { AuthService } from './core/services/auth.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  title = 'web';
  res: any;

  constructor(
    private _authService: AuthService,
    private router: Router,
    private activatedRoute: ActivatedRoute,
  ) {}

  ngOnInit() {
    let success = this.activatedRoute.snapshot.queryParams['success'];
    let message = this.activatedRoute.snapshot.queryParams['message'];
    this.activatedRoute.queryParams.subscribe((params) => {
      console.log('params', params);
    });
    console.log('queryParams', this.activatedRoute.snapshot.queryParams);
    console.log('success', success);
    console.log('message', message);
    if (!success) {
      if (!this._authService.checkLogin()) {
        this.router.navigate(['/login']);
      }
    } else {
      if (success === 'true') {
        this.router.navigate([
          `${this._authService.user().role.toLowerCase()}`,
        ]);
      }
    }
  }

  ngAfterViewInit() {
    console.log('queryParams After', this.activatedRoute.snapshot.queryParams);
  }

  checkLogin() {
    return this._authService.checkLogin();
  }
}
