import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators  } from '@angular/forms';
import {  Router } from '@angular/router';


@Component({
  selector: 'app-day-form',
  templateUrl: './day-form.component.html',
  styleUrls: ['./day-form.component.scss']
})
export class DayFormComponent {
  campuses: string[] = [];
  constructor(private router: Router){}

  ngOnInit(){
    this.campuses=['Campus-1','Campus-2','Campus-3','Campus-4'];
  }


  Form = new FormGroup({
    name: new FormControl(),
    campus:  new FormControl()
  });

  // add New Form Api 
  onSubmit(){
    console.log(this.Form.value);
    this.router.navigate(['admin/settings/day']);
  }
}
