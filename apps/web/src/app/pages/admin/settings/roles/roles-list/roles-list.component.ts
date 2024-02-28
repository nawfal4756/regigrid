import { Component } from '@angular/core';
import { ThemePalette } from '@angular/material/core';
import { ProgressSpinnerMode } from '@angular/material/progress-spinner';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { Roles } from 'src/app/core/models';
import { AdminService } from 'src/app/core/services/api/admin.service';
import { AdminMappingService } from 'src/app/core/services/mappingService/admin-mapping.service';

@Component({
  selector: 'app-roles-list',
  templateUrl: './roles-list.component.html',
  styleUrls: ['./roles-list.component.scss'],
})
export class RolesListComponent {
  displayedColumns: string[] = [
    'position',
    'name',
    'adminRights',
    'attendanceRights',
    'timetableRights',
    'teacherRecordEditRights',
    'studentRecordEditRights',
    'courseRegistrationRights',
    'timetableRecordsRights',
    'logViewRights',
    'actions',
  ];
  rolesList: MatTableDataSource<Roles>;
  count: number = 1; // Start from 1 or any initial count
  color: ThemePalette = 'primary';
  isLoading: boolean = true;
  mode: ProgressSpinnerMode = 'indeterminate';
  value = 50;

  // Function to increment count
  incrementCount(): void {
    this.count++;
  }
  constructor(
    private router: Router,
    private _admin: AdminService,
    private _mapping: AdminMappingService,
  ) {
    this.rolesList = new MatTableDataSource<Roles>();
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.rolesList.filter = filterValue.trim().toLowerCase();
  }

  ngOnInit() {
    this.getList();
  }

  async getList() {
    const res = await this._admin.getRoles();
    console.log(res);
    if (res) {
      const tempRole: Roles[] = res.map((item) => this._mapping.mapRoles(item));
      this.rolesList.data = tempRole;
    }
    this.isLoading = false;
  }

  AddNew() {
    this.router.navigate(['admin/settings/roles/form']);
  }

  async onDelete(element: any) {
    console.log(element);
    const res = await this._admin.deleteRole(element.id);
    if (res) {
      this.getList();
    }
  }

  onEdit(element: any) {
    console.log(element);
    this.router.navigate(['admin/settings/roles/form'], {
      queryParams: { id: element.id },
    });
  }
}
