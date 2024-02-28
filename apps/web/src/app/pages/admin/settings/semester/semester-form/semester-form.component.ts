import { Component } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AdminService } from 'src/app/core/services/api/admin.service';
import { AdminMappingService } from 'src/app/core/services/mappingService/admin-mapping.service';

@Component({
  selector: 'app-semester-form',
  templateUrl: './semester-form.component.html',
  styleUrls: ['./semester-form.component.scss'],
})
export class SemesterFormComponent {
  SemesterDetails: any;
  heading: string = '';
  isChecked: boolean = false;
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private _admin: AdminService,
    private _mapping: AdminMappingService,
  ) {
    this.heading = 'Add New Semester';
  }

  async ngOnInit() {
    this.route.queryParams.subscribe(async (params) => {
      if (params) {
        console.log(params);
        this.getSemesterById(params['id']);
        this.heading = 'Edit Semester Record';
      }
    });
  }

  async getSemesterById(id: number) {
    try {
      const res = await this._admin.getSemesterById(id);
      if (res) {
        this.SemesterDetails = this._mapping.mapSemester(res);
        console.log(this.SemesterDetails);
      }
    } catch (error) {
      console.error('Error fetching city details:', error);
    }
  }

  Form = new FormGroup({
    name: new FormControl(),
    active: new FormControl(),
  });

  // add New Form Api
  async onSubmit() {
    console.log(this.Form.value.name + '   ' + this.Form.value.active);
    if (this.SemesterDetails) {
      const res = await this._admin.updateSemester(
        this.SemesterDetails.id,
        this.Form.value.name,
        this.Form.value.active,
      );
      if (res) {
        this.router.navigate(['admin/semester']);
      }
    } else {
      console.log(this.Form.value);
      const res = await this._admin.addSemester(
        this.Form.value.name,
        this.Form.value.active,
      );
      if (res) {
        this.router.navigate(['admin/semester']);
      }
    }
  }
}
