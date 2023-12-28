import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-teacher-form',
  templateUrl: './teacher-form.component.html',
  styleUrls: ['./teacher-form.component.scss'],
})
export class TeacherFormComponent {
  teacherRooms: string[] = [];
  campuses: string[] = [];
  formHeading: string;
  constructor(private router: Router) {
    this.formHeading = 'Add new teacher record';
  }

  ngOnInit() {
    this.teacherRooms = ['Room-1', 'Room-2', 'Room-3', 'Room-4'];
    this.campuses = ['Campus-1', 'Campus-2', 'Campus-3', 'Campus-4'];
  }

  Form = new FormGroup({
    name: new FormControl(),
    email: new FormControl(),
    teacherRoom: new FormControl(),
    campus: new FormControl(),
  });

  // add New Form Api
  onSubmit() {
    console.log(this.Form.value);
    this.router.navigate(['admin/settings/teacher']);
  }
}
