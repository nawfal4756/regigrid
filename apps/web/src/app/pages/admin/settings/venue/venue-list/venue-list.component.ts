import { Component } from '@angular/core';
import { ThemePalette } from '@angular/material/core';
import { ProgressSpinnerMode } from '@angular/material/progress-spinner';
import {MatTableDataSource} from '@angular/material/table';
import {  Router } from '@angular/router';
import { AdminService } from 'src/app/core/services/api/admin.service';
import { AdminMappingService } from 'src/app/core/services/mappingService/admin-mapping.service';
import { CityModel, VenueModel } from 'types';


@Component({
  selector: 'app-venue-list',
  templateUrl: './venue-list.component.html',
  styleUrls: ['./venue-list.component.scss']
})
export class VenueListComponent {
  displayedColumns: string[] = ['position', 'name','building','campus','capacity','actions'];
  venueList: MatTableDataSource<VenueModel>;
  count: number = 1; // Start from 1 or any initial count
  color: ThemePalette = 'primary';
  mode: ProgressSpinnerMode = 'indeterminate';
  value = 50;

  // Function to increment count
  incrementCount(): void {
    this.count++;
  }
  constructor(private router: Router,private _admin: AdminService,private _mapping:AdminMappingService)
  {
    this.venueList= new MatTableDataSource<VenueModel>();
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.venueList.filter = filterValue.trim().toLowerCase();
  }

  ngOnInit(){
    this.getList();
  }

  async getList(){
    const res = await this._admin.getVenue();
    console.log(res);
    if (res) {
      const tempCity: VenueModel[] = res.map(item => this._mapping.mapVenue(item));
      this.venueList.data = tempCity;
    }
  }

  AddNew(){
    this.router.navigate(['admin/settings/venue/form']);
  }

  async onDelete(element: any) {
    console.log(element);
    const res= await this._admin.deleteVenue(element.id);
    if(res){
      this.getList();
    }
  }

  onEdit(element: any) {
    console.log(element);
    this.router.navigate(['admin/settings/venue/form'], {
      queryParams: { id: element.id }
    });
  }

}
