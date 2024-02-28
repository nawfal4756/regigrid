import { Component } from '@angular/core';
import { ThemePalette } from '@angular/material/core';
import { ProgressSpinnerMode } from '@angular/material/progress-spinner';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';

export interface PeriodicElement {
  position: number;
  name: string;
  teacherRoom: string;
  email: string;
  campus: string;
  profilePic: string;
}

const ELEMENT_DATA: PeriodicElement[] = [
  {
    position: 1,
    name: 'John Doe',
    teacherRoom: 'Room A',
    email: 'john@example.com',
    campus: 'Campus 1',
    profilePic: 'john.jpg',
  },
  {
    position: 2,
    name: 'Jane Smith',
    teacherRoom: 'Room B',
    email: 'jane@example.com',
    campus: 'Campus 2',
    profilePic: 'jane.jpg',
  },
  {
    position: 3,
    name: 'Alice Johnson',
    teacherRoom: 'Room C',
    email: 'alice@example.com',
    campus: 'Campus 1',
    profilePic: 'alice.jpg',
  },
  {
    position: 4,
    name: 'Bob Williams',
    teacherRoom: 'Room D',
    email: 'bob@example.com',
    campus: 'Campus 3',
    profilePic: 'bob.jpg',
  },
  {
    position: 5,
    name: 'Eva Brown',
    teacherRoom: 'Room E',
    email: 'eva@example.com',
    campus: 'Campus 2',
    profilePic: 'eva.jpg',
  },
  {
    position: 6,
    name: 'Michael Davis',
    teacherRoom: 'Room F',
    email: 'michael@example.com',
    campus: 'Campus 1',
    profilePic: 'michael.jpg',
  },
  {
    position: 7,
    name: 'Olivia Wilson',
    teacherRoom: 'Room G',
    email: 'olivia@example.com',
    campus: 'Campus 3',
    profilePic: 'olivia.jpg',
  },
  {
    position: 8,
    name: 'Sophia Martinez',
    teacherRoom: 'Room H',
    email: 'sophia@example.com',
    campus: 'Campus 2',
    profilePic: 'sophia.jpg',
  },
  {
    position: 9,
    name: 'William Taylor',
    teacherRoom: 'Room I',
    email: 'william@example.com',
    campus: 'Campus 1',
    profilePic: 'william.jpg',
  },
  {
    position: 10,
    name: 'Daniel Anderson',
    teacherRoom: 'Room J',
    email: 'daniel@example.com',
    campus: 'Campus 3',
    profilePic: 'daniel.jpg',
  },
];

@Component({
  selector: 'app-teacher-list',
  templateUrl: './teacher-list.component.html',
  styleUrls: ['./teacher-list.component.scss'],
})
export class TeacherListComponent {
  color: ThemePalette = 'primary';
  mode: ProgressSpinnerMode = 'indeterminate';
  value = 50;
  count: number = 1;
  displayedColumns: string[] = [
    'position',
    'name',
    'email',
    'teacherRoom',
    'campus',
    'actions',
  ];
  dataSource = new MatTableDataSource(ELEMENT_DATA);
  isLoading: boolean = true;

  constructor(private router: Router) {
    this.isLoading = false;
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  AddNew() {
    this.router.navigate(['admin/teacher/form']);
  }

  onDelete(element: any) {
    console.log(element);
  }

  onEdit(element: any) {}
}
