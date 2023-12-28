import { Component } from '@angular/core';
import { ThemePalette } from '@angular/material/core';
import { ProgressSpinnerMode } from '@angular/material/progress-spinner';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { AdminService } from 'src/app/core/services/api/admin.service';
import { AdminMappingService } from 'src/app/core/services/mappingService/admin-mapping.service';
import { CourseModel, CourseSemesterModel } from 'types';
import { RegistrationDialogBoxComponent } from '../registration-dialog-box/registration-dialog-box.component';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-course-registration-list',
  templateUrl: './course-registration-list.component.html',
  styleUrls: ['./course-registration-list.component.scss'],
})
export class CourseRegistrationListComponent {
  activity: string;
  color: ThemePalette = 'primary';
  mode: ProgressSpinnerMode = 'indeterminate';
  value = 50;
  displayedColumns: string[] = [
    'position',
    'code',
    'name',
    'creditHours',
    // 'courseType',
    'actions',
  ];
  coursesList: MatTableDataSource<CourseSemesterModel>;
  count: number = 1; // Start from 1 or any initial count

  data = [
    {
      id: 1,
      code: 'SE-2001',
      name: 'Introduction To Software Engineering',
      description:
        'lallalall allallall                 ih          hoh                   tsdi            dii                    tdudtesting description ',
      creditHours: 3,
      courseType: 'core',
    },
    {
      id: 1,
      code: 'SE-2001',
      name: 'Introduction To Software Engineering',
      description: 'testing description ',
      creditHours: 3,
      courseType: 'core',
    },
  ];

  // Function to increment count
  incrementCount(): void {
    this.count++;
  }

  constructor(
    private router: Router,
    private _admin: AdminService,
    public dialog: MatDialog,
    private _mapping: AdminMappingService,
  ) {
    this.coursesList = new MatTableDataSource<CourseSemesterModel>();
    this.activity = 'ACTIVE';
  }

  async ngOnInit() {
    await this.getList();
  }

  async getList() {
    const res = await this._admin.getCourseRegistrationCourses();
    if (res) {
      const tempCourse: CourseSemesterModel[] = res.map((item) =>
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

  async onDelete(element: any) {
    console.log(element);
    const res = await this._admin.deleteCourse(element.code);
    if (res) {
      this.getList();
    }
  }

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
