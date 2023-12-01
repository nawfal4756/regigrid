import { Component } from '@angular/core';
import {MatTableDataSource} from '@angular/material/table';
import {  Router } from '@angular/router';


export interface PeriodicElement {
  position:number;
  name: string;
  building: string ;
  capacity: number;
  campus:string;
};

const ELEMENT_DATA: PeriodicElement[] = [
  { position: 1, name: 'Venue A', building: 'Building X', capacity: 100, campus: 'Campus 1' },
  { position: 2, name: 'Venue B', building: 'Building Y', capacity: 150, campus: 'Campus 2' },
  { position: 3, name: 'Venue C', building: 'Building Z', capacity: 120, campus: 'Campus 1' },
  { position: 4, name: 'Venue D', building: 'Building W', capacity: 80, campus: 'Campus 3' },
  { position: 5, name: 'Venue E', building: 'Building P', capacity: 200, campus: 'Campus 2' },
  { position: 6, name: 'Venue F', building: 'Building Q', capacity: 90, campus: 'Campus 1' },
  { position: 7, name: 'Venue G', building: 'Building R', capacity: 110, campus: 'Campus 3' },
  { position: 8, name: 'Venue H', building: 'Building S', capacity: 180, campus: 'Campus 2' },
  { position: 9, name: 'Venue I', building: 'Building T', capacity: 130, campus: 'Campus 1' },
  { position: 10, name: 'Venue J', building: 'Building U', capacity: 160, campus: 'Campus 3' },
];

@Component({
  selector: 'app-venue-list',
  templateUrl: './venue-list.component.html',
  styleUrls: ['./venue-list.component.scss']
})
export class VenueListComponent {
  displayedColumns: string[] = ['position', 'name','building','campus','capacity','actions'];
  dataSource = new MatTableDataSource(ELEMENT_DATA);

  constructor(private router: Router){}

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  AddNew(){
    this.router.navigate(['admin/settings/venue/form']);
  }

  onDelete(element: any) {
    console.log(element);
  }

  onEdit(element: any) {

  }

}
