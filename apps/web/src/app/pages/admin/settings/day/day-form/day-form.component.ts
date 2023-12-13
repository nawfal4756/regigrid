import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators  } from '@angular/forms';
import { MatTableDataSource } from '@angular/material/table';
import {  Router } from '@angular/router';
import { AdminService } from 'src/app/core/services/api/admin.service';
import { AdminMappingService } from 'src/app/core/services/mappingService/admin-mapping.service';
import { CampusModel } from 'types';


@Component({
  selector: 'app-day-form',
  templateUrl: './day-form.component.html',
  styleUrls: ['./day-form.component.scss']
})
export class DayFormComponent {
  campusList: MatTableDataSource<CampusModel>;
  constructor(private router: Router,private _admin: AdminService,private _mapping: AdminMappingService)
  {
    this.campusList = new MatTableDataSource<CampusModel>();
  }

  ngOnInit(){
    this.getList();
  }

  async getList() {
    const res = await this._admin.getCampus();
    if (res) {
      const tempCity: CampusModel[] = res.map(item => this._mapping.mapCampus(item));
      this.campusList.data = tempCity;
    }
    
  }


  Form = new FormGroup({
    name: new FormControl(),
    campus:  new FormControl()
  });

  // add New Form Api 
  async onSubmit(){
    console.log(this.Form.value);
    const res = await this._admin.addDay(this.Form.value.name,this.Form.value.campus);
    if(res){
      this.router.navigate(['admin/settings/day']);
    }
  }
}
