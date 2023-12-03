import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators  } from '@angular/forms';
import { MatTableDataSource } from '@angular/material/table';
import {  Router } from '@angular/router';
import { AdminService } from 'src/app/core/services/api/admin.service';
import { AdminMappingService } from 'src/app/core/services/mappingService/admin-mapping.service';
import { CampusModel, CityModel } from 'types';


@Component({
  selector: 'app-campus-form',
  templateUrl: './campus-form.component.html',
  styleUrls: ['./campus-form.component.scss']
})
export class CampusFormComponent {
  cityList: MatTableDataSource<CityModel>;


  constructor(
    private router: Router,
    private _admin: AdminService,
    private _mapping: AdminMappingService
  ) {
    this.cityList = new MatTableDataSource<CampusModel>();
  }

  batchForm = new FormGroup({
    campus: new FormControl(),
    cityId: new FormControl()
  });

  async ngOnInit() {
    await this.getList();
  }

  async getList() {
    const res = await this._admin.getCity();
    if (res) {
      const tempCity: CityModel[] = res.map(item => this._mapping.mapCity(item));
      this.cityList.data = tempCity;
    }
    console.log(this.cityList.data);
  }

  // add New Form Api 
  async onSubmit(){
    console.log(this.batchForm.value);
    const res = await this._admin.addCampus(this.batchForm.value.campus,this.batchForm.value.cityId);
    if(res){
      this.router.navigate(['admin/settings/campus']);
    }
  }
}
