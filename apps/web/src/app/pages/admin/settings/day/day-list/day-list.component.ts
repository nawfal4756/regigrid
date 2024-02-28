import { Component } from '@angular/core';
import { ThemePalette } from '@angular/material/core';
import { ProgressSpinnerMode } from '@angular/material/progress-spinner';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { Day } from 'src/app/core/models';
import { AdminService } from 'src/app/core/services/api/admin.service';
import { AdminMappingService } from 'src/app/core/services/mappingService/admin-mapping.service';

@Component({
  selector: 'app-day-list',
  templateUrl: './day-list.component.html',
  styleUrls: ['./day-list.component.scss'],
})
export class DayListComponent {
  color: ThemePalette = 'primary';
  mode: ProgressSpinnerMode = 'indeterminate';
  value = 50;
  displayedColumns: string[] = ['position', 'name', 'campus', 'actions'];
  daysList: MatTableDataSource<Day>;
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
    this.daysList = new MatTableDataSource<Day>();
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.daysList.filter = filterValue.trim().toLowerCase();
  }

  ngOnInit() {
    this.getList();
  }

  async getList() {
    const res = await this._admin.getdays();
    console.log(res);
    if (res) {
      const tempCampus: Day[] = res.map((item) => this._mapping.mapDay(item));
      this.daysList.data = tempCampus;
    }
    this.isLoading = false;
  }

  AddNew() {
    this.router.navigate(['admin/settings/day/form']);
  }

  async onDelete(element: any) {
    console.log(element);
    const res = await this._admin.deleteDay(element.id);
    if (res) {
      this.getList();
    }
  }

  onEdit(element: any) {
    this.router.navigate(['admin/settings/day/form'], {
      queryParams: { id: element.id },
    });
  }
}
