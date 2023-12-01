import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators  } from '@angular/forms';
import {  Router } from '@angular/router';

@Component({
  selector: 'app-venue-form',
  templateUrl: './venue-form.component.html',
  styleUrls: ['./venue-form.component.scss']
})
export class VenueFormComponent {
  buildings: string[] = [];
  campuses: string[] = [];
  constructor(private router: Router){}

  ngOnInit(){
    this.buildings=['CS-Building','EE-Building'];
    this.campuses=['Campus-1','Campus-2','Campus-3','Campus-4'];
  }


  Form = new FormGroup({
    name: new FormControl(),
    building: new FormControl(), 
    capacity: new FormControl(),
    campus:  new FormControl()
  });

  // add New Form Api 
  onSubmit(){
    console.log(this.Form.value);
    this.router.navigate(['admin/settings/venue']);
  }
}
