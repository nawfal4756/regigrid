import { Component } from '@angular/core';
import { AuthService } from 'src/app/core/services/auth.service';

@Component({
  selector: 'app-toolbar-menu',
  templateUrl: './toolbar-menu.component.html',
  styleUrls: ['./toolbar-menu.component.scss']
})
export class ToolbarMenuComponent {
  constructor(private authService: AuthService) {
  }

  ngOnInit(): void {
  }

  logout(): void {
    console.log('Logout');
    this.authService.logout();
  }
}
