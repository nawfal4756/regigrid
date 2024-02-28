import { Component, Inject, ViewEncapsulation } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-registration-dialog-box',
  templateUrl: './registration-dialog-box.component.html',
  styleUrls: ['./registration-dialog-box.component.scss'],
  encapsulation: ViewEncapsulation.None // Add this line

})
export class RegistrationDialogBoxComponent {
  description:string ='';

  constructor(
    public dialogRef: MatDialogRef<RegistrationDialogBoxComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
  ){
    console.log(data);
    this.description=data.CourseDescription;
  }

  async ngOnInit() {
  
  }
}
