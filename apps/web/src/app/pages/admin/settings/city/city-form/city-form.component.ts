import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators  } from '@angular/forms';
import {  Router } from '@angular/router';
import { AdminService } from 'src/app/core/services/api/admin.service';

@Component({
  selector: 'app-city-form',
  templateUrl: './city-form.component.html',
  styleUrls: ['./city-form.component.scss']
})
export class CityFormComponent {
  constructor(private router: Router, private _admin:AdminService){}

  cityForm = new FormGroup({
    city: new FormControl()
  })

  // add New Form Api 
  onSubmit(){
    console.log(this.cityForm.value);
    const res= this._admin.addCity(this.cityForm.value.city)
    if(res){
      this.router.navigate(['admin/settings/city']);
    }
  }
}
