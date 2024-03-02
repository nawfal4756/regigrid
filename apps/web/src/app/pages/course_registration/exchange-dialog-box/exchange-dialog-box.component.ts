import {
  Component,
  ElementRef,
  Inject,
  OnInit,
  ViewChild,
} from '@angular/core';
import { FormControl } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { map, startWith } from 'rxjs';
import { Course, CourseExchange, Student } from 'src/app/core/models';
import { AdminService } from 'src/app/core/services/api/admin.service';
import { StudentService } from 'src/app/core/services/api/student.service';
import { AdminMappingService } from 'src/app/core/services/mappingService/admin-mapping.service';
import { StudentMappingService } from 'src/app/core/services/mappingService/student-mapping.service';
import {
  ExchangeDialogData,
  ExchangeDialogType,
} from 'src/app/core/types/ExchangeDialog.type';

@Component({
  selector: 'app-exchange-dialog-box',
  templateUrl: './exchange-dialog-box.component.html',
  styleUrls: ['./exchange-dialog-box.component.scss'],
})
export class ExchangeDialogBoxComponent implements OnInit {
  @ViewChild('courseInput') courseInput: ElementRef<HTMLInputElement>;
  @ViewChild('studentInput') studentInput: ElementRef<HTMLInputElement>;
  courses: Course[] = [];
  students: Student[] = [];
  filterCoursesList: Course[] = [];
  filterStudentsList: Student[] = [];
  courseToExchange: string = '';
  studentToExchange: string = '';
  dialogType = ExchangeDialogType;
  key: string = '';
  submitted: boolean = false;
  courseExchange: CourseExchange;

  constructor(
    public dialogRef: MatDialogRef<ExchangeDialogBoxComponent>,
    @Inject(MAT_DIALOG_DATA) public data: ExchangeDialogData,
    private _adminService: AdminService,
    private _adminMapping: AdminMappingService,
    private _studentService: StudentService,
    private _studentMapping: StudentMappingService,
  ) {}

  ngOnInit() {
    this.getCourses();
    this.getStudents();
  }

  async getCourses() {
    const res = await this._adminService.getCourses();
    if (res) {
      this.courses = [];
      res?.forEach((course) => {
        this.courses.push(this._adminMapping.mapCourse(course));
      });

      this.filterCoursesList = this.courses.slice();
    }
  }

  async getStudents() {
    const res = await this._adminService.getStudents();
    if (res) {
      this.students = [];
      res?.forEach((student) => {
        this.students.push(this._adminMapping.mapStudent(student));
      });

      this.filterStudentsList = this.students.slice();
    }
  }

  filterCourses() {
    const search = this.courseInput.nativeElement.value;
    this.filterCoursesList = this.courses.filter((course) => {
      return (
        course.code?.toLowerCase().includes(search?.toLowerCase()) ||
        course.name?.toLowerCase().includes(search?.toLowerCase())
      );
    });
  }

  filterStudents() {
    const search = this.studentInput.nativeElement.value;
    this.filterStudentsList = this.students.filter((student) => {
      return student.rollNumber?.toLowerCase().includes(search?.toLowerCase());
    });
  }

  onSubmit() {
    this.dialogRef.close({
      course: this.courseToExchange,
      student: this.studentToExchange,
    });
  }

  async onExchange() {
    this.submitted = true;
    const res = await this._studentService.getExchangeInfo(this.key);
    if (res) {
      this.courseExchange = this._studentMapping.mapCourseExchange(res);
    }
    this.submitted = false;
  }

  async onExchangeComplete() {
    const res = await this._studentService.exchangeCourse(this.key);
    if (res) {
      this.dialogRef.close();
    }
  }
}
