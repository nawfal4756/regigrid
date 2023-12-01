import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators  } from '@angular/forms';
import {  Router } from '@angular/router';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent {
  batches: string[] = [];
  constructor(private router: Router){}

  ngOnInit(){
    this.batches=['Batch 1','Batch 2', 'Batch 3' , 'Batch 4'];
  }


  Form = new FormGroup({
    rollNumber: new FormControl(),
    name: new FormControl(),
    email: new FormControl(),
    batch: new FormControl(),
    cgpa:  new FormControl()
  });

  // add New Form Api 
  onSubmit(){
    console.log(this.Form.value);
    this.router.navigate(['admin/settings/student']);
  }
}
