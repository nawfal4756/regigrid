import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators  } from '@angular/forms';
import {  Router } from '@angular/router';
import { AdminService } from 'src/app/core/services/api/admin.service';
import { AdminMappingService } from 'src/app/core/services/mappingService/admin-mapping.service';

@Component({
  selector: 'app-course-form',
  templateUrl: './course-form.component.html',
  styleUrls: ['./course-form.component.scss']
})
export class CourseFormComponent {
  creditHours: string[] = []; // Array to store cities fetched from API
  courseTypes: string[] = [];
  constructor
  (
    private router: Router,
    private _admin: AdminService,
    private _mapping: AdminMappingService  
  ){}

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
  async onSubmit(){
    console.log(this.Form.value);
    const res = await this._admin.addCourse(this.Form.value.course,this.Form.value.code ,this.Form.value.description , parseInt(this.Form.value.creditHour) , this.Form.value.courseType);
    if(res){
      this.router.navigate(['admin/settings/course']);
    }
  }
}
