import { Component } from '@angular/core';
import { BooleanStateService } from '../../../core/services/boolean-state.service';
import { AuthService } from 'src/app/core/services/auth.service';
import { User } from 'src/app/core/models';
import { AdminMappingService } from 'src/app/core/services/mappingService/admin-mapping.service';

@Component({
  selector: 'app-toolbar',
  templateUrl: './toolbar.component.html',
  styleUrls: ['./toolbar.component.scss'],
})
export class ToolbarComponent {
  menu: boolean = true;
  user: User = new User();
  constructor(
    private booleanStateService: BooleanStateService,
    private authService: AuthService,
    private mapping: AdminMappingService,
  ) {}

  ngOnInit() {
    this.getUserInfo();
  }

  async getUserInfo() {
    const res = await this.authService.getUserInfo();
    this.user = this.mapping.mapUser(res);
    this.authService.user.set(this.user);
  }

  MenuButtonClicked() {
    console.log('Menu Button Is Clcikerd ');
    this.menu = !this.menu;
    this.booleanStateService.updateBooleanState(this.menu);
  }
}
