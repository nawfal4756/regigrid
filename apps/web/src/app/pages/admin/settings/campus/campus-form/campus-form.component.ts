import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators  } from '@angular/forms';
import {  Router } from '@angular/router';


@Component({
  selector: 'app-campus-form',
  templateUrl: './campus-form.component.html',
  styleUrls: ['./campus-form.component.scss']
})
export class CampusFormComponent {
  cities: string[] = []; // Array to store cities fetched from API

  constructor(private router: Router){}

  batchForm = new FormGroup({
    campus: new FormControl(),
    city: new FormControl()
  });

  ngOnInit(){
    this.cities=['City A' , 'City B' , 'City C','City D' ,'City E','City F']
  }

  // add New Form Api 
  onSubmit(){
    console.log(this.batchForm.value);
    this.router.navigate(['admin/settings/campus']);
  }
}
