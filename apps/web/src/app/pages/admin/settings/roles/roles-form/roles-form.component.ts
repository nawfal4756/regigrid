import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import {  Router } from '@angular/router';

@Component({
  selector: 'app-roles-form',
  templateUrl: './roles-form.component.html',
  styleUrls: ['./roles-form.component.scss']
})
export class RolesFormComponent {
  constructor(private router: Router, private formBuilder: FormBuilder){}

  Form = this.formBuilder.group({
    name: ['', Validators.required],
    adminRights: [false], // Set default value to false
    attendanceEditRights: [false],
    timetableRights: [false],
    teacherRecordEditRights: [false],
    studentRecordEditRights: [false],
    courseRegistrationRights: [false],
    timetableRecordsRights: [false],
    logViewRights: [false]
  });

  // add New Form Api 
  onSubmit(){
    console.log(this.Form.value);
    this.router.navigate(['admin/settings/roles']);
  }
}
