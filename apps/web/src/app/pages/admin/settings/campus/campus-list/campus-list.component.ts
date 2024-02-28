import { Component } from '@angular/core';
import { ThemePalette } from '@angular/material/core';
import { ProgressSpinnerMode } from '@angular/material/progress-spinner';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { elementAt } from 'rxjs';
import { Campus } from 'src/app/core/models';
import { AdminService } from 'src/app/core/services/api/admin.service';
import { AdminMappingService } from 'src/app/core/services/mappingService/admin-mapping.service';

@Component({
  selector: 'app-campus-list',
  templateUrl: './campus-list.component.html',
  styleUrls: ['./campus-list.component.scss'],
})
export class CampusListComponent {
  color: ThemePalette = 'primary';
  mode: ProgressSpinnerMode = 'indeterminate';
  value = 50;
  displayedColumns: string[] = ['position', 'name', 'city', 'actions'];
  campusList: MatTableDataSource<Campus>;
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
    this.campusList = new MatTableDataSource<Campus>();
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.campusList.filter = filterValue.trim().toLowerCase();
  }

  ngOnInit() {
    this.getList();
  }

  async getList() {
    const res = await this._admin.getCampus();
    console.log(res);
    if (res) {
      const tempCampus: Campus[] = res.map((item) =>
        this._mapping.mapCampus(item),
      );
      this.campusList.data = tempCampus;
    }
    this.isLoading = false;
  }

  AddNew() {
    this.router.navigate(['admin/settings/campus/form']);
  }

  async onDelete(element: any) {
    console.log(element);
    const res = await this._admin.deleteCampus(element.id);
    if (res) {
      this.getList();
    }
  }

  onEdit(element: any) {
    this.router.navigate(['admin/settings/campus/form'], {
      queryParams: { id: element.id },
    });
  }
}
