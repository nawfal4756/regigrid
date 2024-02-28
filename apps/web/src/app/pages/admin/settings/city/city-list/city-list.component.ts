import { Component } from '@angular/core';
import { ThemePalette } from '@angular/material/core';
import { ProgressSpinnerMode } from '@angular/material/progress-spinner';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { City } from 'src/app/core/models';
import { AdminService } from 'src/app/core/services/api/admin.service';
import { AdminMappingService } from 'src/app/core/services/mappingService/admin-mapping.service';

@Component({
  selector: 'app-city-list',
  templateUrl: './city-list.component.html',
  styleUrls: ['./city-list.component.scss'],
})
export class CityListComponent {
  color: ThemePalette = 'primary';
  mode: ProgressSpinnerMode = 'indeterminate';
  value = 50;
  displayedColumns: string[] = ['position', 'name', 'actions'];
  cityList: MatTableDataSource<City>;
  count: number = 1;
  isLoading: boolean = true; // Start from 1 or any initial count

  // Function to increment count
  incrementCount(): void {
    this.count++;
  }

  constructor(
    private router: Router,
    private _admin: AdminService,
    private _mapping: AdminMappingService,
  ) {
    this.cityList = new MatTableDataSource<City>();
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.cityList.filter = filterValue.trim().toLowerCase();
  }

  ngOnInit() {
    console.log('Fetching city list details ');
    this.getList();
  }

  async getList() {
    const res = await this._admin.getCity();
    console.log(res);
    if (res) {
      const tempCity: City[] = res.map((item) => this._mapping.mapCity(item));
      this.cityList.data = tempCity;
      // this.itemCount=this.batchesList.data.length;
    }
    this.isLoading = false;
  }

  AddNew() {
    this.router.navigate(['admin/settings/city/form']);
  }

  async onDelete(element: any) {
    console.log(element);
    const res = await this._admin.deleteCity(element.id);
    if (res) {
      this.getList();
    }
  }

  onEdit(element: any) {
    this.router.navigate(['admin/settings/city/form'], {
      queryParams: { id: element.id },
    });
  }
}
