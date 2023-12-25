import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AdminService } from 'src/app/core/services/api/admin.service';
import { AdminMappingService } from 'src/app/core/services/mappingService/admin-mapping.service';

@Component({
  selector: 'app-roles-form',
  templateUrl: './roles-form.component.html',
  styleUrls: ['./roles-form.component.scss'],
})
export class RolesFormComponent {
  formHeading: string;
  constructor(
    private router: Router,
    private formBuilder: FormBuilder,
    private _admin: AdminService,
    private _mapping: AdminMappingService,
  ) {
    this.formHeading = 'Add new role record';
  }

  Form = this.formBuilder.group({
    name: ['', Validators.required],
    adminRights: [false], // Set default value to false
    attendanceEditRights: [false],
    timetableRights: [false],
    teacherRecordEditRights: [false],
    studentRecordEditRights: [false],
    courseRegistrationRights: [false],
    timetableRecordsRights: [false],
    logViewRights: [false],
  });

  // add New Form Api
  async onSubmit() {
    console.log(this.Form.value);
    const res = this._admin.addRole(
      // this.Form.value.id ,
      this.Form.value.name,
      this.Form.value.adminRights,
      this.Form.value.attendanceEditRights,
      this.Form.value.courseRegistrationRights,
      this.Form.value.timetableRights,
      this.Form.value.studentRecordEditRights,
      this.Form.value.timetableRecordsRights,
      this.Form.value.logViewRights,
      this.Form.value.teacherRecordEditRights,
    );

    if (res) {
      this.router.navigate(['admin/settings/roles']);
    }
  }
}
