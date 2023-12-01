import { Component } from '@angular/core';
import {MatTableDataSource} from '@angular/material/table';
import {  Router } from '@angular/router';


export interface PeriodicElement {
  name: string;
  code: string ;
  position: number;
  description:string;
  courseType: string
  creditHours: number ;
};
const ELEMENT_DATA: PeriodicElement[] = [
  { position: 1, code: 'SE-3002', name: 'Software Engineering', description: 'Introduction to SE', creditHours: 3, courseType: 'Core' },
  { position: 2, code: 'CS-4097', name: 'Advanced Algorithms', description: 'Algorithm design principles', creditHours: 4, courseType: 'Elective' },
  { position: 3, code: 'DB-2001', name: 'Database Management', description: 'Database design and implementation', creditHours: 3, courseType: 'Core' },
  { position: 4, code: 'NET-2023', name: 'Networking Fundamentals', description: 'Fundamental principles of networking', creditHours: 3, courseType: 'Core' },
  { position: 5, code: 'AI-4076', name: 'Artificial Intelligence', description: 'Introduction to AI and machine learning', creditHours: 4, courseType: 'Elective' },
  { position: 6, code: 'HCI-3010', name: 'Human-Computer Interaction', description: 'Designing user-friendly interfaces', creditHours: 3, courseType: 'Core' },
  { position: 7, code: 'DBA-4035', name: 'Database Administration', description: 'Managing databases and systems', creditHours: 4, courseType: 'Elective' },
  { position: 8, code: 'SEC-4001', name: 'Cybersecurity Basics', description: 'Fundamentals of cybersecurity', creditHours: 3, courseType: 'Core' },
  { position: 9, code: 'ML-5002', name: 'Machine Learning', description: 'Advanced machine learning concepts', creditHours: 4, courseType: 'Elective' },
  { position: 10, code: 'SWT-3018', name: 'Software Testing', description: 'Principles of software testing', creditHours: 3, courseType: 'Core' },
];




@Component({
  selector: 'app-course-list',
  templateUrl: './course-list.component.html',
  styleUrls: ['./course-list.component.scss']
})

export class CourseListComponent {
  displayedColumns: string[] = ['position','code', 'name','description','creditHours','courseType','actions'];
  dataSource = new MatTableDataSource(ELEMENT_DATA);

  constructor(private router: Router){}

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  AddNew(){
    this.router.navigate(['admin/settings/course/form']);
  }

  onDelete(element: any) {
    console.log(element);
  }

  onEdit(element: any) {

  }
}
