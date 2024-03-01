import { Component } from '@angular/core';
import { ThemePalette } from '@angular/material/core';
import { ProgressSpinnerMode } from '@angular/material/progress-spinner';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { AdminMappingService } from 'src/app/core/services/mappingService/admin-mapping.service';
import { MatDialog } from '@angular/material/dialog';
import { CourseSemester } from 'src/app/core/models';
import { StudentService } from 'src/app/core/services/api/student.service';
import { SettingsKey, SettingsValue } from 'src/app/core/types/Settings.type';
import { UiService } from 'src/app/core/services/ui.service';
import { NbToastrService } from '@nebular/theme';
import { RegistrationDialogBoxComponent } from '../registration-dialog-box/registration-dialog-box.component';
import { ExchangeDialogBoxComponent } from '../exchange-dialog-box/exchange-dialog-box.component';
import { CopyDialogBoxComponent } from '../../shared/copy-dialog-box/copy-dialog-box.component';
import { ExchangeDialogType } from 'src/app/core/types/ExchangeDialog.type';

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
  uiService: UiService;
  displayedColumns: string[] = [
    'position',
    'code',
    'name',
    'creditHours',
    // 'courseType',
    'actions',
  ];
  coursesList: MatTableDataSource<CourseSemester>;
  isLoading: boolean = true;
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
    private toastService: NbToastrService,
  ) {
    this.coursesList = new MatTableDataSource<CourseSemester>();
    this.uiService = new UiService(toastService);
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
    this.isLoading = false;
  }

  async getList() {
    this.isLoading = true;
    const res = await this._student.getCourseRegistrationCourses();
    if (res) {
      const tempCourse: CourseSemester[] = res.map((item) =>
        this._mapping.mapCourseSemester(item),
      );
      this.coursesList.data = tempCourse;
      console.log(tempCourse);
    }
    this.isLoading = false;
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

  async onEnroll(element: any) {
    console.log(element);
    const res = await this._student.registerCourse(element.course?.code);
    console.log(res);
    if (res.success) {
      this.uiService.showSuccessToast(res.message);
      element.registered = true;
      this.getList();
    } else {
      this.uiService.showErrorToast(res.message);
    }
  }

  async onDrop(element: any) {
    console.log(element);
    const res = await this._student.dropCourse(element.course?.code);
    console.log(res);
    if (res.success) {
      this.uiService.showSuccessToast(res.message);
      element.registered = false;
      this.getList();
    } else {
      this.uiService.showErrorToast(res.message);
    }
  }

  onExchange(element: CourseSemester) {
    const dialogRef = this.dialog.open(ExchangeDialogBoxComponent, {
      data: {
        type: ExchangeDialogType.GenerateExchange,
        data: { course: element?.course },
      },
    });

    dialogRef.afterClosed().subscribe(async (result) => {
      if (result) {
        const res = await this._student.generateKey(
          element.courseId,
          result.course,
          result.student,
        );
        if (res) {
          this.uiService.showSuccessToast('Key Generated');
          this.dialog.open(CopyDialogBoxComponent, {
            data: {
              title: 'Exchange Key',
              key: res?.key,
            },
          });
        }
      }
    });
  }

  onCourseExchange() {
    const dialogRef = this.dialog.open(ExchangeDialogBoxComponent, {
      data: { type: ExchangeDialogType.Exchange, data: null },
    });

    dialogRef.afterClosed().subscribe(async (result) => {
      if (result) {
      }
    });
  }

  openDialog(element: any): void {
    const dialogRef = this.dialog.open(RegistrationDialogBoxComponent, {
      data: {
        CourseDescription: element.course?.description,
      },
    });
  }
}
