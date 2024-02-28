import { Component } from '@angular/core';
import { ThemePalette } from '@angular/material/core';
import { ProgressSpinnerMode } from '@angular/material/progress-spinner';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { Course } from 'src/app/core/models';
import { AdminService } from 'src/app/core/services/api/admin.service';
import { AdminMappingService } from 'src/app/core/services/mappingService/admin-mapping.service';

@Component({
  selector: 'app-course-list',
  templateUrl: './course-list.component.html',
  styleUrls: ['./course-list.component.scss'],
})
export class CourseListComponent {
  color: ThemePalette = 'primary';
  mode: ProgressSpinnerMode = 'indeterminate';
  value = 50;
  displayedColumns: string[] = [
    'position',
    'code',
    'name',
    'description',
    'creditHours',
    'actions',
  ];
  coursesList: MatTableDataSource<Course>;
  count: number = 1; // Start from 1 or any initial count
  data: any;
  isLoading: boolean = true;

  // Function to increment count
  incrementCount(): void {
    this.count++;
  }

  constructor(
    private router: Router,
    private _admin: AdminService,
    private _mapping: AdminMappingService,
  ) {
    this.coursesList = new MatTableDataSource<Course>();
  }

  async ngOnInit() {
    await this.getList();
  }

  async getList() {
    const res = await this._admin.getCourses();
    console.log(res);
    if (res) {
      const tempCourse: Course[] = res.map((item) =>
        this._mapping.mapCourse(item),
      );
      this.coursesList.data = tempCourse;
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

  async onDelete(element: any) {
    console.log(element);
    const res = await this._admin.deleteCourse(element.code);
    if (res) {
      this.getList();
    }
  }

  onEdit(element: any) {
    this.router.navigate(['admin/settings/course/form'], {
      queryParams: { id: element.code },
    });
  }
}
