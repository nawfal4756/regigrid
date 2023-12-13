import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators  } from '@angular/forms';
import {  Router } from '@angular/router';
import { AdminService } from 'src/app/core/services/api/admin.service';


@Component({
  selector: 'app-domain-form',
  templateUrl: './domain-form.component.html',
  styleUrls: ['./domain-form.component.scss']
})
export class DomainFormComponent {

  constructor(private router: Router ,private _admin: AdminService){}

  Form = new FormGroup({
    domainName: new FormControl(),
    shortForm: new FormControl()
  });

  // add New Form Api 
  async onSubmit(){
    console.log(this.Form.value);
    const res = await this._admin.addDomain(this.Form.value.domainName,this.Form.value.shortForm );
    if(res){
      this.router.navigate(['admin/settings/domain']);
    }
    
  }
}
