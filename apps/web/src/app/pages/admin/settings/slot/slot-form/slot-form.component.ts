import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-slot-form',
  templateUrl: './slot-form.component.html',
  styleUrls: ['./slot-form.component.scss'],
})
export class SlotFormComponent {
  sdate = new Date(1990, 0, 1);
  campuses: string[] = [];
  days: string[] = [];
  formHeading: string;
  constructor(private router: Router) {
    this.formHeading = 'Add new slot record';
  }

  ngOninit() {
    this.campuses = ['Campus-1', 'Campus-2', 'Campus-3', 'Campus-4'];
    this.days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  }

  Form = new FormGroup({
    name: new FormControl(),
    startDate: new FormControl(),
    endDate: new FormControl(),
    campus: new FormControl(),
    day: new FormControl(),
  });

  // add New Form Api
  onSubmit() {
    console.log(this.Form.value);
    this.router.navigate(['admin/settings/slot']);
  }
}
