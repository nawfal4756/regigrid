import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AdminService } from 'src/app/core/services/api/admin.service';
import { AdminMappingService } from 'src/app/core/services/mappingService/admin-mapping.service';

@Component({
  selector: 'app-city-form',
  templateUrl: './city-form.component.html',
  styleUrls: ['./city-form.component.scss'],
})
export class CityFormComponent {
  cityDetails: any;
  formHeading: string;
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private _admin: AdminService,
    private _mapping: AdminMappingService,
  ) {
    this.formHeading = 'Add new city record';
  }

  cityForm = new FormGroup({
    city: new FormControl(),
  });

  async ngOnInit() {
    this.route.queryParams.subscribe(async (params) => {
      if (params) {
        this.getCity(params['id']);
      }
    });
  }

  async getCity(id: string) {
    try {
      const res = await this._admin.getCityById(id);
      if (res) {
        this.formHeading = 'Edit city record';
        this.cityDetails = this._mapping.mapCity(res);
        console.log(this.cityDetails);
      }
    } catch (error) {
      console.error('Error fetching city details:', error);
    }
  }

  // add New Form Api
  async onSubmit() {
    if (this.cityDetails) {
      const res = await this._admin.updateCity(
        this.cityDetails.id,
        this.cityForm.value.city,
      );
      if (res) {
        this.router.navigate(['admin/settings/city']);
      }
    } else {
      console.log(this.cityForm.value.city);
      const res = this._admin.addCity(this.cityForm.value.city);
      if (res) {
        this.router.navigate(['admin/settings/city']);
      }
    }
  }
}
