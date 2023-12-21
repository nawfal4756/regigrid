import { Component } from '@angular/core';
import { BooleanStateService } from '../../../core/services/boolean-state.service';


@Component({
  selector: 'app-toolbar',
  templateUrl: './toolbar.component.html',
  styleUrls: ['./toolbar.component.scss'],
  
})
export class ToolbarComponent {
  menu: boolean = true;
  constructor(private booleanStateService: BooleanStateService){}

  MenuButtonClicked(){
    console.log("Menu Button Is Clcikerd ");
    this.menu = !this.menu;
    this.booleanStateService.updateBooleanState(this.menu);
  }
  
}
