import { Component } from '@angular/core';
import {MatTableDataSource} from '@angular/material/table';
import {  Router } from '@angular/router';


export interface PeriodicElement {
  position:number;
  name: string;
  rollNumber: string ;
  email: string;
  batch:string;
  profilePic: string
  cgpa: number ;
};

const ELEMENT_DATA: PeriodicElement[] = [
  { position: 1, name: 'John Doe', rollNumber: 'ABC123', email: 'john@example.com', batch: 'Batch A', profilePic: 'john.jpg', cgpa: 3.5 },
  { position: 2, name: 'Jane Smith', rollNumber: 'DEF456', email: 'jane@example.com', batch: 'Batch B', profilePic: 'jane.jpg', cgpa: 3.7 },
  { position: 3, name: 'Alice Johnson', rollNumber: 'GHI789', email: 'alice@example.com', batch: 'Batch C', profilePic: 'alice.jpg', cgpa: 3.9 },
  { position: 4, name: 'Bob Williams', rollNumber: 'JKL012', email: 'bob@example.com', batch: 'Batch A', profilePic: 'bob.jpg', cgpa: 3.2 },
  { position: 5, name: 'Eva Brown', rollNumber: 'MNO345', email: 'eva@example.com', batch: 'Batch B', profilePic: 'eva.jpg', cgpa: 3.8 },
  { position: 6, name: 'Michael Davis', rollNumber: 'PQR678', email: 'michael@example.com', batch: 'Batch C', profilePic: 'michael.jpg', cgpa: 3.4 },
  { position: 7, name: 'Olivia Wilson', rollNumber: 'STU901', email: 'olivia@example.com', batch: 'Batch A', profilePic: 'olivia.jpg', cgpa: 3.6 },
  { position: 8, name: 'Sophia Martinez', rollNumber: 'VWX234', email: 'sophia@example.com', batch: 'Batch B', profilePic: 'sophia.jpg', cgpa: 3.1 },
  { position: 9, name: 'William Taylor', rollNumber: 'YZA567', email: 'william@example.com', batch: 'Batch C', profilePic: 'william.jpg', cgpa: 3.9 },
  { position: 10, name: 'Daniel Anderson', rollNumber: 'BCD890', email: 'daniel@example.com', batch: 'Batch A', profilePic: 'daniel.jpg', cgpa: 3.3 },
];




@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.scss']
})
export class StudentListComponent {
  displayedColumns: string[] = ['position','rollNumber', 'name','email','batch','cgpa','actions'];
  dataSource = new MatTableDataSource(ELEMENT_DATA);

  constructor(private router: Router){}

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  AddNew(){
    this.router.navigate(['admin/settings/student/form']);
  }

  onDelete(element: any) {
    console.log(element);
  }

  onEdit(element: any) {

  }
}
