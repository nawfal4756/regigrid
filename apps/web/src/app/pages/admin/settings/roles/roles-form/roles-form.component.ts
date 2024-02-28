import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AdminService } from 'src/app/core/services/api/admin.service';
import { AdminMappingService } from 'src/app/core/services/mappingService/admin-mapping.service';

@Component({
  selector: 'app-roles-form',
  templateUrl: './roles-form.component.html',
  styleUrls: ['./roles-form.component.scss'],
})
export class RolesFormComponent {
  rolesDetails: any;
  formHeading: string;

  constructor(
    private router: Router,
    private formBuilder: FormBuilder,
    private _admin: AdminService,
    private _mapping: AdminMappingService,
    private route: ActivatedRoute,
  ) {
    this.formHeading = 'Add New Role Record';
  }

  ngOnInit() {
    this.route.queryParams.subscribe(async (params) => {
      if (params) {
        this.getRoleById(params['id']);
      }
    });

    this.initForm();
  }

  async getRoleById(id: number) {
    try {
      const res = await this._admin.getRoleById(id);
      if (res) {
        this.rolesDetails = this._mapping.mapRoles(res);
        this.updateFormWithRolesDetails();
      }
    } catch (error) {
      console.error('Error fetching city details:', error);
    }
  }

  initForm() {
    this.Form = this.formBuilder.group({
      name: ['', Validators.required],
      adminRights: [false],
      attendanceEditRights: [false],
      timetableRights: [false],
      teacherRecordEditRights: [false],
      studentRecordEditRights: [false],
      courseRegistrationRights: [false],
      timetableRecordsRights: [false],
      logViewRights: [false],
    });
  }

  updateFormWithRolesDetails() {
    if (this.rolesDetails) {
      this.Form.patchValue({
        name: this.rolesDetails.name || '',
        adminRights: this.rolesDetails.adminRights || false,
        attendanceEditRights: this.rolesDetails.attendanceEditRights || false,
        timetableRights: this.rolesDetails.timetableRights || false,
        teacherRecordEditRights:
          this.rolesDetails.teacherRecordEditRights || false,
        studentRecordEditRights:
          this.rolesDetails.studentRecordEditRights || false,
        courseRegistrationRights:
          this.rolesDetails.courseRegistrationRights || false,
        timetableRecordsRights:
          this.rolesDetails.timetableRecordsRights || false,
        logViewRights: this.rolesDetails.logViewRights || false,
      });
    }
  }

  Form: FormGroup = this.formBuilder.group({
    name: ['', Validators.required],
    adminRights: [false],
    attendanceEditRights: [false],
    timetableRights: [false],
    teacherRecordEditRights: [false],
    studentRecordEditRights: [false],
    courseRegistrationRights: [false],
    timetableRecordsRights: [false],
    logViewRights: [false],
  });

  async onSubmit() {
    console.log('These are the roles I submitted', this.Form.value);
    if (this.rolesDetails) {
      const res = await this._admin.updateRole(
        this.rolesDetails.id,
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
        this.router.navigate(['admin/roles']);
      }
    } else {
      const res = this._admin.addRole(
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
        this.router.navigate(['admin/roles']);
      }
    }
  }
}
