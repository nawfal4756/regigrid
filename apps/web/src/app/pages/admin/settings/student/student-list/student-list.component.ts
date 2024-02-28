import { Component } from '@angular/core';
import { ThemePalette } from '@angular/material/core';
import { ProgressSpinnerMode } from '@angular/material/progress-spinner';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { Student } from 'src/app/core/models';
import { AdminService } from 'src/app/core/services/api/admin.service';
import { AdminMappingService } from 'src/app/core/services/mappingService/admin-mapping.service';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.scss'],
})
export class StudentListComponent {
  color: ThemePalette = 'primary';
  mode: ProgressSpinnerMode = 'indeterminate';
  value = 50;
  displayedColumns: string[] = [
    'position',
    'rollNumber',
    'name',
    'email',
    'batch',
    'cgpa',
    'actions',
  ];
  studentsList: MatTableDataSource<Student>;
  count: number = 1; // Start from 1 or any initial count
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
    this.studentsList = new MatTableDataSource<Student>();
  }

  async ngOnInit() {
    await this.getList();
  }

  async getList() {
    const res = await this._admin.getStudents();
    if (res) {
      const tempCourse: Student[] = res.map((item) =>
        this._mapping.mapStudent(item),
      );
      this.studentsList.data = tempCourse;
    }
    console.log(this.studentsList);
    this.isLoading = false;
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.studentsList.filter = filterValue.trim().toLowerCase();
  }

  AddNew() {
    this.router.navigate(['admin/settings/student/form']);
  }

  onDelete(element: any) {
    console.log(element);
  }

  onEdit(element: any) {}
}
