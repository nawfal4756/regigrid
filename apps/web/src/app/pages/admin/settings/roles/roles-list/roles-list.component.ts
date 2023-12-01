import { Component } from '@angular/core';
import {MatTableDataSource} from '@angular/material/table';
import {  Router } from '@angular/router';


export interface PeriodicElement {
  position:number ; 
  name: string;
  adminRights: boolean;
  attendanceRights: boolean ;
  timetableRights: boolean ;
  teacherRecordEditRights: boolean;
  studentRecordEditRights: boolean;
  courseRegistrationRights: boolean;
  timetableRecordsRights: boolean;
  logViewRights: boolean;
};

const ELEMENT_DATA: PeriodicElement[] = [
  { position: 1, name: 'Role 1', adminRights: true, attendanceRights: false, timetableRights: true, teacherRecordEditRights: true, studentRecordEditRights: false, courseRegistrationRights: true, timetableRecordsRights: false, logViewRights: true },
  { position: 2, name: 'Role 2', adminRights: false, attendanceRights: true, timetableRights: false, teacherRecordEditRights: false, studentRecordEditRights: true, courseRegistrationRights: true, timetableRecordsRights: true, logViewRights: false },
  { position: 3, name: 'Role 3', adminRights: true, attendanceRights: true, timetableRights: false, teacherRecordEditRights: false, studentRecordEditRights: false, courseRegistrationRights: true, timetableRecordsRights: true, logViewRights: false },
  { position: 4, name: 'Role 4', adminRights: false, attendanceRights: false, timetableRights: true, teacherRecordEditRights: true, studentRecordEditRights: true, courseRegistrationRights: false, timetableRecordsRights: false, logViewRights: true },
  { position: 5, name: 'Role 5', adminRights: true, attendanceRights: true, timetableRights: true, teacherRecordEditRights: false, studentRecordEditRights: false, courseRegistrationRights: false, timetableRecordsRights: true, logViewRights: false },
  { position: 6, name: 'Role 6', adminRights: false, attendanceRights: true, timetableRights: true, teacherRecordEditRights: true, studentRecordEditRights: true, courseRegistrationRights: true, timetableRecordsRights: false, logViewRights: true },
];

@Component({
  selector: 'app-roles-list',
  templateUrl: './roles-list.component.html',
  styleUrls: ['./roles-list.component.scss']
})
export class RolesListComponent {
  displayedColumns: string[] = ['position', 'name','adminRights','attendanceRights','timetableRights','teacherRecordEditRights','studentRecordEditRights','courseRegistrationRights','timetableRecordsRights','logViewRights','actions'];
  dataSource = new MatTableDataSource(ELEMENT_DATA);

  constructor(private router: Router){}

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  AddNew(){
    this.router.navigate(['admin/settings/roles/form']);
  }

  onDelete(element: any) {
    console.log(element);
  }

  onEdit(element: any) {

  }
}
