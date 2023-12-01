import { Component } from '@angular/core';
import {MatTableDataSource} from '@angular/material/table';
import {  Router } from '@angular/router';


export interface PeriodicElement {
  position:number;
  name: string;
  startTime:Date ;
  endTime:Date;
  campus:string;
  day:string
};

const ELEMENT_DATA: PeriodicElement[] = [
  { position: 1, name: 'Event 1', startTime: new Date('2023-11-23T08:00:00'), endTime: new Date('2023-11-23T10:00:00'), campus: 'Campus 1', day: 'Monday' },
  { position: 2, name: 'Event 2', startTime: new Date('2023-11-24T09:00:00'), endTime: new Date('2023-11-24T11:00:00'), campus: 'Campus 2', day: 'Tuesday' },
  { position: 3, name: 'Event 3', startTime: new Date('2023-11-25T10:00:00'), endTime: new Date('2023-11-25T12:00:00'), campus: 'Campus 1', day: 'Wednesday' },
  { position: 4, name: 'Event 4', startTime: new Date('2023-11-26T11:00:00'), endTime: new Date('2023-11-26T13:00:00'), campus: 'Campus 3', day: 'Thursday' },
  { position: 5, name: 'Event 5', startTime: new Date('2023-11-27T12:00:00'), endTime: new Date('2023-11-27T14:00:00'), campus: 'Campus 2', day: 'Friday' },
  { position: 6, name: 'Event 6', startTime: new Date('2023-11-28T13:00:00'), endTime: new Date('2023-11-28T15:00:00'), campus: 'Campus 1', day: 'Saturday' },
  { position: 7, name: 'Event 7', startTime: new Date('2023-11-29T14:00:00'), endTime: new Date('2023-11-29T16:00:00'), campus: 'Campus 3', day: 'Sunday' },
  { position: 8, name: 'Event 8', startTime: new Date('2023-11-30T15:00:00'), endTime: new Date('2023-11-30T17:00:00'), campus: 'Campus 2', day: 'Monday' },
  { position: 9, name: 'Event 9', startTime: new Date('2023-12-01T16:00:00'), endTime: new Date('2023-12-01T18:00:00'), campus: 'Campus 1', day: 'Tuesday' },
  { position: 10, name: 'Event 10', startTime: new Date('2023-12-02T17:00:00'), endTime: new Date('2023-12-02T19:00:00'), campus: 'Campus 3', day: 'Wednesday' },
];



@Component({
  selector: 'app-slot-list',
  templateUrl: './slot-list.component.html',
  styleUrls: ['./slot-list.component.scss']
})
export class SlotListComponent {
  displayedColumns: string[] = ['position', 'name','startTime','endTime','campus','day','actions'];
  dataSource = new MatTableDataSource(ELEMENT_DATA);

  constructor(private router: Router){}

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  AddNew(){
    this.router.navigate(['admin/settings/slot/form']);
  }

  onDelete(element: any) {
    console.log(element);
  }

  onEdit(element: any) {

  }
}
