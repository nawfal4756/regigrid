import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators  } from '@angular/forms';
import { MatTableDataSource } from '@angular/material/table';
import {  Router } from '@angular/router';
import { AdminService } from 'src/app/core/services/api/admin.service';
import { AdminMappingService } from 'src/app/core/services/mappingService/admin-mapping.service';
import { CampusModel, DayModel } from 'types';

@Component({
  selector: 'app-slot-form',
  templateUrl: './slot-form.component.html',
  styleUrls: ['./slot-form.component.scss'],
})
export class SlotFormComponent {
  sdate = new Date(1990, 0, 1);
  
  campusList: MatTableDataSource<CampusModel>;
  daysList: MatTableDataSource<DayModel>;
  constructor
  (
    private router: Router,
    private _admin: AdminService,
    private _mapping:AdminMappingService
  )
  {
    this.campusList= new MatTableDataSource<CampusModel>();
    this.daysList= new MatTableDataSource<DayModel>();
  }

  ngOnInit(){
    this.getCampus();
    this.getDays();
  }

  async getCampus (){
    const res = await this._admin.getCampus();
    console.log(res);
    if (res) {
      const tempCity: CampusModel[] = res.map(item => this._mapping.mapCampus(item));
      this.campusList.data = tempCity;
    }
  }

  async getDays (){
    const res = await this._admin.getdays();
    console.log(res);
    if (res) {
      const temp: DayModel[] = res.map(item => this._mapping.mapDay(item));
      this.daysList.data = temp;
    }
  }


  Form = new FormGroup({
    name: new FormControl(),
    startTime: new FormControl(),
    endTime: new FormControl(),
    campus: new FormControl(),
    day: new FormControl(),
  });

  // add New Form Api
  async onSubmit() {
    console.log(this.Form.value);
    const res = await this._admin.addSlot(
      this.Form.value.name,
      new Date(this.Form.value.startTime),
      new Date(this.Form.value.endTime),
      this.Form.value.campus,
      this.Form.value.day
    );
    if (res) {
      this.router.navigate(['admin/settings/slot']);
    }
  }

  
}
