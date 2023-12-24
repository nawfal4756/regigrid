import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators  } from '@angular/forms';
import { MatTableDataSource } from '@angular/material/table';
import {  ActivatedRoute, Router } from '@angular/router';
import { AdminService } from 'src/app/core/services/api/admin.service';
import { AdminMappingService } from 'src/app/core/services/mappingService/admin-mapping.service';
import { CampusModel, CityModel, DayModel } from 'types';

@Component({
  selector: 'app-slot-form',
  templateUrl: './slot-form.component.html',
  styleUrls: ['./slot-form.component.scss']
})
export class SlotFormComponent {
  sdate = new Date(1990, 0, 1);
  campusList: MatTableDataSource<CampusModel>;
  daysList: MatTableDataSource<DayModel>;
  days: string[] =[];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private _admin: AdminService,    
    private _mapping: AdminMappingService
  ) {
    this.campusList = new MatTableDataSource<CampusModel>();
    this.daysList= new MatTableDataSource<DayModel>();
  }

  ngOnInit(){
    this.getCampus();
    this.getDays();
  }

  async getDays (){
    try{
      const res = await this._admin.getdays();
      console.log("These are the days - ",res);
      if (res) {
        const temp: DayModel[] = res.map(item => this._mapping.mapDay(item));
        this.daysList.data = temp;
      }
    }
    catch(err){
      console.error('Error fetching batch details:', err);
    }
  }
  
  async getCampus (){
    try {
      const res = await this._admin.getCampus();
      console.log("These are the campuses - ",res);
      if (res) {
        const temp: CampusModel[] = res.map(item => this._mapping.mapCampus(item));
        this.campusList.data = temp;
      }
    } catch (error) {
      console.error('Error fetching batch details:', error);
    }
  }

  Form = new FormGroup({
    name: new FormControl(),
    startDate: new FormControl(), 
    endDate: new FormControl(),
    campus:  new FormControl(),
    day: new FormControl()
    
  });

  // add New Form Api 
  onSubmit(){
    console.log(this.Form.value);
    this.router.navigate(['admin/settings/slot']);
  }
}
