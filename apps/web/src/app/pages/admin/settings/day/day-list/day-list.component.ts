import { Component } from '@angular/core';
import {MatTableDataSource} from '@angular/material/table';
import {  Router } from '@angular/router';


export interface PeriodicElement {
  position: number ;
  name: string;
  campus:string;
};

const ELEMENT_DATA: PeriodicElement[] = [
  { position: 1, name: 'Day A', campus: 'Campus 1' },
  { position: 2, name: 'Day B', campus: 'Campus 2' },
  { position: 3, name: 'Day C', campus: 'Campus 1' },
  { position: 4, name: 'Day D', campus: 'Campus 3' },
  { position: 5, name: 'Day E', campus: 'Campus 2' },
  
];

@Component({
  selector: 'app-day-list',
  templateUrl: './day-list.component.html',
  styleUrls: ['./day-list.component.scss']
})
export class DayListComponent {
  displayedColumns: string[] = ['position', 'name','campus','actions'];
  dataSource = new MatTableDataSource(ELEMENT_DATA);

  constructor(private router: Router){}

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  AddNew(){
    this.router.navigate(['admin/settings/day/form']);
  }

  onDelete(element: any) {
    console.log(element);
  }

  onEdit(element: any) {

  }
}
