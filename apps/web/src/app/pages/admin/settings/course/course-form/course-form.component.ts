import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators  } from '@angular/forms';
import {  Router } from '@angular/router';

@Component({
  selector: 'app-course-form',
  templateUrl: './course-form.component.html',
  styleUrls: ['./course-form.component.scss']
})
export class CourseFormComponent {
  creditHours: string[] = []; // Array to store cities fetched from API
  courseTypes: string[] = [];
  constructor(private router: Router){}

  ngOnInit(){
    this.creditHours=['1','2','3','4'];
    this.courseTypes=['Core','Elective'];
  }

  Form = new FormGroup({
    code: new FormControl(),
    course: new FormControl(),
    description: new FormControl(),
    creditHour: new FormControl(),
    courseType:  new FormControl()
  });

  // add New Form Api 
  onSubmit(){
    console.log(this.Form.value);
    this.router.navigate(['admin/settings/course']);
  }
}
