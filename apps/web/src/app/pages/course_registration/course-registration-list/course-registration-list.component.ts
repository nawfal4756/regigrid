import { Component } from '@angular/core';
import { ThemePalette } from '@angular/material/core';
import { ProgressSpinnerMode } from '@angular/material/progress-spinner';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { AdminService } from 'src/app/core/services/api/admin.service';
import { AdminMappingService } from 'src/app/core/services/mappingService/admin-mapping.service';
import { RegistrationDialogBoxComponent } from '../registration-dialog-box/registration-dialog-box.component';
import { MatDialog } from '@angular/material/dialog';
import { CourseSemester } from 'src/app/core/models';
import { StudentService } from 'src/app/core/services/api/student.service';
import { SettingsKey, SettingsValue } from 'src/app/core/types/Settings.type';

@Component({
  selector: 'app-course-registration-list',
  templateUrl: './course-registration-list.component.html',
  styleUrls: ['./course-registration-list.component.scss'],
})
export class CourseRegistrationListComponent {
  color: ThemePalette = 'primary';
  mode: ProgressSpinnerMode = 'indeterminate';
  value = 50;
  active: boolean = false;
  displayedColumns: string[] = [
    'position',
    'code',
    'name',
    'creditHours',
    // 'courseType',
    'actions',
  ];
  coursesList: MatTableDataSource<CourseSemester>;
  count: number = 1; // Start from 1 or any initial count
  // Function to increment count
  incrementCount(): void {
    this.count++;
  }

  constructor(
    private router: Router,
    public dialog: MatDialog,
    private _student: StudentService,
    private _mapping: AdminMappingService,
  ) {
    this.coursesList = new MatTableDataSource<CourseSemester>();
  }

  ngOnInit() {
    this.getStatus();
  }

  async getStatus() {
    const res = await this._student.getCourseRegistrationStatus();
    if (res) {
      res[SettingsKey.CourseRegistration] === SettingsValue.True
        ? (this.active = true)
        : (this.active = false);
      if (res[SettingsKey.CourseRegistrationList] === SettingsValue.True) {
        this.getList();
      }
    }
  }

  async getList() {
    const res = await this._student.getCourseRegistrationCourses();
    if (res) {
      const tempCourse: CourseSemester[] = res.map((item) =>
        this._mapping.mapCourseSemester(item),
      );
      this.coursesList.data = tempCourse;
      console.log(tempCourse);
    }
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.coursesList.filter = filterValue.trim().toLowerCase();
  }

  AddNew() {
    this.router.navigate(['admin/settings/course/form']);
  }

  // async onDelete(element: any) {
  //   console.log(element);
  //   const res = await this._admin.deleteCourse(element.code);
  //   if (res) {
  //     this.getList();
  //   }
  // }

  onEnroll(element: any) {}

  onDrop(element: any) {}

  openDialog(element: any): void {
    const dialogRef = this.dialog.open(RegistrationDialogBoxComponent, {
      data: {
        CourseDescription: element.course?.description,
      },
    });
  }
}
