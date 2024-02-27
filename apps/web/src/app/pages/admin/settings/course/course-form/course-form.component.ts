import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, map, startWith } from 'rxjs';
import { Course, CourseType } from 'src/app/core/models';
import { AdminService } from 'src/app/core/services/api/admin.service';
import { AdminMappingService } from 'src/app/core/services/mappingService/admin-mapping.service';

@Component({
  selector: 'app-course-form',
  templateUrl: './course-form.component.html',
  styleUrls: ['./course-form.component.scss'],
})
export class CourseFormComponent {
  creditHours: string[] = []; // Array to store cities fetched from API
  courseDetails: Course;
  courseTypeList: MatTableDataSource<CourseType>;
  coursesList: MatTableDataSource<Course>;
  formHeading: string;
  constructor(
    private router: Router,
    private _admin: AdminService,
    private _mapping: AdminMappingService,
    private route: ActivatedRoute,
  ) {
    this.coursesList = new MatTableDataSource<Course>();
    this.formHeading = 'Add new course record';
    this.courseTypeList = new MatTableDataSource<CourseType>();
  }

  async ngOnInit() {
    this.creditHours = ['1', '2', '3', '4'];
    await this.getCourseTypes();
    await this.getCourseList();
    this.route.queryParams.subscribe(async (params) => {
      if (params) {
        this.getCourse(params['id']);
      }
    });
  }

  async getCourseList() {
    const res = await this._admin.getCourses();
    console.log(res);
    if (res) {
      const tempCourse: Course[] = res.map((item) =>
        this._mapping.mapCourse(item),
      );
      this.coursesList.data = tempCourse;
    }
  }

  async getCourseTypes() {
    const res = await this._admin.getCourseTypes();
    if (res) {
      const temp: CourseType[] = res.map((item) =>
        this._mapping.mapCourseType(item),
      );
      this.courseTypeList.data = temp;
    }
  }

  async getCourse(code: string) {
    try {
      const res = await this._admin.getCourseById(code);
      if (res) {
        this.formHeading = 'Edit course record';
        this.courseDetails = this._mapping.mapCourse(res);
        this.Form.patchValue({
          code: this.courseDetails.code,
          course: this.courseDetails.name,
          description: this.courseDetails.description,
          creditHour: this.courseDetails.creditHours.toString(),
          courseType: this.courseDetails.courseCourseType.map((item) => item.courseTypeId),
          preRequisites: this.courseDetails.preRequisite.map((item) => item.preRequisiteCode),
          courseLabId: this.courseDetails.labCourseId,
          minCreditHours: this.courseDetails.minCreditHours,
        });
        this.Form.updateValueAndValidity();
        console.log(this.courseDetails);
        console.log(this.courseDetails.courseCourseType.map((item) => item.courseTypeId.toString()));
      } console.log(this.Form.value);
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
    preRequisites: new FormControl(),
    courseLabId: new FormControl(),
    minCreditHours: new FormControl(),
  });

  // add New Form Api
  async onSubmit() {
    if (this.courseDetails) {
      const res = await this._admin.updateCourse(
        this.courseDetails.name,
        this.courseDetails.code,
        this.courseDetails.description,
        this.courseDetails.creditHours,
        this.courseDetails.courseCourseType.map((item) => item.courseTypeId),
        this.courseDetails.preRequisite.map((item) => item.preRequisiteCode),
        this.courseDetails.labCourseId,
        this.courseDetails.minCreditHours,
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
        this.Form.value.preRequisites,
        this.Form.value.courseLabId,
        this.Form.value.minCreditHours,
      );
      if (res) {
        this.router.navigate(['admin/settings/course']);
      }
    }
  }
}
