import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import { AdminService } from 'src/app/core/services/api/admin.service';
import { AdminMappingService } from 'src/app/core/services/mappingService/admin-mapping.service';
import { CampusModel } from 'types';

@Component({
  selector: 'app-day-form',
  templateUrl: './day-form.component.html',
  styleUrls: ['./day-form.component.scss'],
})
export class DayFormComponent {
  campusList: MatTableDataSource<CampusModel>;
  dayDetails: any;
  formHeading: string;
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private _admin: AdminService,
    private _mapping: AdminMappingService,
  ) {
    this.campusList = new MatTableDataSource<CampusModel>();
    this.formHeading = 'Add new day record';
  }

  async ngOnInit() {
    this.getList();
    this.route.queryParams.subscribe(async (params) => {
      if (params) {
        this.getDay(params['id']);
      }
    });
  }

  async getDay(id: string) {
    try {
      const res = await this._admin.getDayById(id);
      if (res) {
        this.formHeading = 'Edit day record';
        this.dayDetails = this._mapping.mapDay(res);
        console.log(this.dayDetails);
      }
    } catch (error) {
      console.error('Error fetching city details:', error);
    }
  }

  async getList() {
    const res = await this._admin.getCampus();
    if (res) {
      const tempCity: CampusModel[] = res.map((item) =>
        this._mapping.mapCampus(item),
      );
      this.campusList.data = tempCity;
    }
  }

  Form = new FormGroup({
    name: new FormControl(),
    campus: new FormControl(),
  });

  // add New Form Api
  async onSubmit() {
    if (this.dayDetails) {
      const res = await this._admin.updateDay(
        this.dayDetails.id,
        this.Form.value.name,
        this.Form.value.campus,
      );
      if (res) {
        this.router.navigate(['admin/settings/day']);
      }
    } else {
      console.log(this.Form.value);
      const res = await this._admin.addDay(
        this.Form.value.name,
        this.Form.value.campus,
      );
      if (res) {
        this.router.navigate(['admin/settings/day']);
      }
    }
  }
}
