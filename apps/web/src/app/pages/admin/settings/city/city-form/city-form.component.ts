import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators  } from '@angular/forms';
import {  Router } from '@angular/router';

@Component({
  selector: 'app-city-form',
  templateUrl: './city-form.component.html',
  styleUrls: ['./city-form.component.scss']
})
export class CityFormComponent {
  constructor(private router: Router){}

  cityForm = new FormGroup({
    city: new FormControl()
  })

  // add New Form Api 
  onSubmit(){
    console.log(this.cityForm.value);
    this.router.navigate(['admin/settings/city']);
  }
}
