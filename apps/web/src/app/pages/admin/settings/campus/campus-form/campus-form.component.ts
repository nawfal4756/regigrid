import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators, FormBuilder } from '@angular/forms';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import { AdminService } from 'src/app/core/services/api/admin.service';
import { AdminMappingService } from 'src/app/core/services/mappingService/admin-mapping.service';
import { CampusModel, CityModel } from 'types';

@Component({
  selector: 'app-campus-form',
  templateUrl: './campus-form.component.html',
  styleUrls: ['./campus-form.component.scss'],
})
export class CampusFormComponent {
  cityList: MatTableDataSource<CityModel>;
  campusDetails: any;
  formHeading: string;

  batchForm: FormGroup;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private formBuilder: FormBuilder,
    private _admin: AdminService,
    private _mapping: AdminMappingService,
  ) {
    this.cityList = new MatTableDataSource<CityModel>();
    this.formHeading = 'Add new campus record';

    // Initialize the form with FormBuilder
    this.batchForm = this.formBuilder.group({
      campus: [''],
      cityId: ['', Validators.required], // Required field
    });
  }

  ngOnInit() {
    this.getList();
    this.route.queryParams.subscribe(async (params) => {
      if (params) {
        await this.getCampus(params['id']);
        this.setDefaultCity(); // Set default city after getting campus details
      }
    });
  }

  async getCampus(id: string) {
    try {
      const res = await this._admin.getCampusById(id);
      if (res) {
        this.formHeading = 'Edit campus record';
        this.campusDetails = this._mapping.mapCampus(res);
      }
    } catch (error) {
      console.error('Error fetching batch details:', error);
    }
  }

  async getList() {
    const res = await this._admin.getCity();
    if (res) {
      const tempCity: CityModel[] = res.map((item) =>
        this._mapping.mapCity(item),
      );
      this.cityList.data = tempCity;
    }
  }

  setDefaultCity() {
    if (this.campusDetails && this.campusDetails.cityId) {
      this.batchForm.patchValue({ cityId: this.campusDetails.cityId });
    }
  }

  // add New Form Api
  async onSubmit() {
    if (this.campusDetails) {
      const res = await this._admin.updateCampus(
        this.campusDetails.id,
        this.batchForm.value.campus,
        this.batchForm.value.cityId,
      );
      if (res) {
        this.router.navigate(['admin/settings/campus']);
      }
    } else {
      console.log(this.batchForm.value);
      const res = await this._admin.addCampus(
        this.batchForm.value.campus,
        this.batchForm.value.cityId,
      );
      if (res) {
        this.router.navigate(['admin/settings/campus']);
      }
    }
  }
}
