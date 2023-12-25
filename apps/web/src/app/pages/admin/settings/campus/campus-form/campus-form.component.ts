import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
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

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private _admin: AdminService,
    private _mapping: AdminMappingService,
  ) {
    this.cityList = new MatTableDataSource<CityModel>();
    this.formHeading = 'Add new campus record';
  }

  batchForm = new FormGroup({
    campus: new FormControl(),
    cityId: new FormControl(),
  });

  async ngOnInit() {
    await this.getList();
    this.route.queryParams.subscribe(async (params) => {
      if (params) {
        this.getCampus(params['id']);
      }
    });
  }

  async getCampus(id: string) {
    try {
      const res = await this._admin.getCampusById(id);
      if (res) {
        this.formHeading = 'Edit campus record';
        this.campusDetails = this._mapping.mapCampus(res);
        console.log(this.campusDetails);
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
    console.log(this.cityList.data);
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
