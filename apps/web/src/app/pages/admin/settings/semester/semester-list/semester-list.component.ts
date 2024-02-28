import { Component } from '@angular/core';
import { ThemePalette } from '@angular/material/core';
import { ProgressSpinnerMode } from '@angular/material/progress-spinner';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { Semester } from 'src/app/core/models';
import { AdminService } from 'src/app/core/services/api/admin.service';
import { AdminMappingService } from 'src/app/core/services/mappingService/admin-mapping.service';

@Component({
  selector: 'app-semester-list',
  templateUrl: './semester-list.component.html',
  styleUrls: ['./semester-list.component.scss'],
})
export class SemesterListComponent {
  color: ThemePalette = 'primary';
  mode: ProgressSpinnerMode = 'indeterminate';
  value = 50;
  displayedColumns: string[] = ['position', 'Name', 'Active', 'actions'];
  semesterList: MatTableDataSource<Semester>;
  count: number = 1;
  isLoading: boolean = true;

  incrementCount(): void {
    this.count++;
  }

  constructor(
    private router: Router,
    private _admin: AdminService,
    private _mapping: AdminMappingService,
  ) {
    this.semesterList = new MatTableDataSource<Semester>();
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.semesterList.filter = filterValue.trim().toLowerCase();
  }

  ngOnInit() {
    this.getList();
  }

  async getList() {
    const res = await this._admin.getSemester();
    console.log('This is the semester', res);
    if (res) {
      const temp: Semester[] = res.map((item) =>
        this._mapping.mapSemester(item),
      );
      this.semesterList.data = temp;
      console.log('la  - -  ', this.semesterList.data);
    }
    this.isLoading = false;
  }

  AddNew() {
    this.router.navigate(['admin/settings/semester/form']);
  }

  async onDelete(element: any) {
    console.log(element);
    const res = await this._admin.deleteSemester(element.id);
    if (res) {
      this.getList();
    }
  }

  onEdit(element: any) {
    console.log(element);
    this.router.navigate(['admin/settings/semester/form'], {
      queryParams: { id: element.id },
    });
  }
}
