import { Component } from '@angular/core';
import {MatTableDataSource} from '@angular/material/table';
import {  Router } from '@angular/router';


export interface PeriodicElement {
  name: string;
  position: number;
  city: string
};

const ELEMENT_DATA: PeriodicElement[] = [
  {position: 1, name: 'Hydrogen', city:'Karachi'},
  {position: 2, name: 'Helium', city:'Karachi'},
  {position: 3, name: 'Lithium', city:'Karachi'},
  {position: 4, name: 'Beryllium', city:'Karachi'},
  {position: 5, name: 'Boron', city:'Karachi'},
  {position: 6, name: 'Carbon', city:'Karachi'},
  {position: 7, name: 'Nitrogen', city:'Karachi'},
  {position: 8, name: 'Oxygen', city:'Karachi'},
  {position: 9, name: 'Fluorine', city:'Karachi'},
  {position: 10, name: 'Neon', city:'Karachi'}
];
@Component({
  selector: 'app-campus-list',
  templateUrl: './campus-list.component.html',
  styleUrls: ['./campus-list.component.scss']
})
export class CampusListComponent {
  displayedColumns: string[] = ['position', 'name','city','actions'];
  dataSource = new MatTableDataSource(ELEMENT_DATA);

  constructor(private router: Router){}

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  AddNew(){
    this.router.navigate(['admin/settings/campus/form']);
  }

  onDelete(element: any) {
    console.log(element);
  }

  onEdit(element: any) {

  }
}
