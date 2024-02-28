import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import { Batch, Student } from 'src/app/core/models';
import { AdminService } from 'src/app/core/services/api/admin.service';
import { AdminMappingService } from 'src/app/core/services/mappingService/admin-mapping.service';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss'],
})
export class StudentFormComponent {
  batchList: MatTableDataSource<Batch>;
  formHeading: string;
  studentsList: MatTableDataSource<Student>;
  studentDetails: Student;

  constructor(
    private router: Router,
    private _admin: AdminService,
    private _mapping: AdminMappingService,
    private route: ActivatedRoute,
  ) {
    this.batchList = new MatTableDataSource<Batch>();
    this.formHeading = 'Add new student record';
    this.studentsList = new MatTableDataSource<Student>();
  }

    async ngOnInit() {
      await this.getList();
      /*await this.getStudentList();
      this.route.queryParams.subscribe(async (params) => {
        if (params) {
          this.getStudent(params['id']);
        }
      });*/
    }

    /*async getStudent(id: string) {
      const res = await this._admin.getStudentById(id);
      if (res) {
        this.formHeading = 'Update student record';
        this.studentDetails = this._mapping.mapStudent(res);
        this.Form.patchValue({
          rollNumber: this.studentDetails.rollNumber,
          name: this.studentDetails.name,
          email: this.studentDetails.email,
          batch: this.studentDetails.batchId,
          cgpa: this.studentDetails.cgpa,
        });
      }
    }*/

    async getList() {
      const res = await this._admin.getBatches();
      if (res) {
        const tempBatch: Batch[] = res.map((item) => this._mapping.mapCity(item));
        this.batchList.data = tempBatch;
      }
    }

  /*async getStudentList() {
    const res = await this._admin.getStudents();
    console.log(res);
    if (res) {
      const tempStudent: Student[] = res.map((item) =>
        this._mapping.mapStudent(item),
      );
      this.studentsList.data = tempStudent;
    }
  }*/

  Form = new FormGroup({
    rollNumber: new FormControl(),
    name: new FormControl(),
    email: new FormControl(),
    batch: new FormControl(),
    cgpa: new FormControl(),
  });

  // add New Form Api
  async onSubmit() {
    /*if (this.studentDetails) {
      const res = await this._admin.updateStudent(
        this.Form.value.name,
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
        this.router.navigate(['admin/settings/student']);
      }
    }*/
  }
}
