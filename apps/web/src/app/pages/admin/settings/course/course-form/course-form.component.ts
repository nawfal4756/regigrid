import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import { AdminService } from 'src/app/core/services/api/admin.service';
import { AdminMappingService } from 'src/app/core/services/mappingService/admin-mapping.service';
import { CourseModel, CourseTypeModel } from 'types';

@Component({
  selector: 'app-course-form',
  templateUrl: './course-form.component.html',
  styleUrls: ['./course-form.component.scss'],
})
export class CourseFormComponent {
  creditHours: string[] = []; // Array to store cities fetched from API
  courseDetails: any;
  courseTypeList: MatTableDataSource<CourseTypeModel>;
  formHeading: string;
  constructor(
    private router: Router,
    private _admin: AdminService,
    private _mapping: AdminMappingService,
    private route: ActivatedRoute,
  ) {
    this.formHeading = 'Add new course record';
    this.courseTypeList= new MatTableDataSource<CourseTypeModel>();

  }

  ngOnInit() {
    this.creditHours = ['1', '2', '3', '4'];
    this.getCourseTypes();
    this.route.queryParams.subscribe(async (params) => {
      if (params) {
        this.getCourse(params['id']);
      }
    });
  }

  async getCourseTypes(){
    const res = await this._admin.getCourseTypes();
    if (res) {
      const temp: CourseTypeModel[] = res.map(item => this._mapping.mapCourseType(item));
      this.courseTypeList.data = temp;
    }
  }

  async getCourse(code: string) {
    try {
      const res = await this._admin.getCourseById(code);
      if (res) {
        this.formHeading = 'Edit course record';
        this.courseDetails = this._mapping.mapCourse(res);
        console.log(this.courseDetails);
      }
    } catch (error) {
      console.error('Error fetching city details:', error);
    }
  }

  Form = new FormGroup({
    code: new FormControl(),
    course: new FormControl(),
    description: new FormControl(),
    creditHour: new FormControl(),
    courseType: new FormControl(),
  });

  // add New Form Api
  async onSubmit() {
    if (this.courseDetails) {
      const res = await this._admin.updateCourse(
        this.courseDetails.name,
        this.courseDetails.code,
        this.courseDetails.description,
        parseInt(this.courseDetails.creditHours),
        this.courseDetails.courseType,
      );
      if (res) {
        this.router.navigate(['admin/settings/course']);
      }
    } else {
      console.log('Inside course form for add ', this.Form);
      const res = this._admin.addCourse(
        this.Form.value.course,
        this.Form.value.code,
        this.Form.value.description,
        parseInt(this.Form.value.creditHour),
        this.Form.value.courseType,
      );
      if (res) {
        this.router.navigate(['admin/settings/course']);
      }
    }
  }
}
