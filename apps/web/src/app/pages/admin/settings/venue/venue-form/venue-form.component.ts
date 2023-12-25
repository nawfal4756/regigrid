import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import { AdminService } from 'src/app/core/services/api/admin.service';
import { AdminMappingService } from 'src/app/core/services/mappingService/admin-mapping.service';
import { CampusModel } from 'types';

@Component({
  selector: 'app-venue-form',
  templateUrl: './venue-form.component.html',
  styleUrls: ['./venue-form.component.scss'],
})
export class VenueFormComponent {
  buildings: string[] = [];
  // buildingList: MatTableDataSource<>;
  campusList: MatTableDataSource<CampusModel>;
  formHeading: string;
  venueDetails: any;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private _admin: AdminService,
    private _mapping: AdminMappingService,
  ) {
    this.campusList = new MatTableDataSource<CampusModel>();
    this.formHeading = 'Add new venue record';
  }

  async ngOnInit() {
    this.buildings = ['CS-Building', 'EE-Building'];
    this.getList();
    this.route.queryParams.subscribe(async (params) => {
      if (params) {
        this.getVenue(params['id']);
      }
    });
  }

  async getVenue(id: string) {
    try {
      const res = await this._admin.getVenueById(id);
      if (res) {
        this.formHeading = 'Edit venue record';
        this.venueDetails = this._mapping.mapVenue(res);
        console.log(this.venueDetails);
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
    console.log(this.campusList.data);
  }

  Form = new FormGroup({
    name: new FormControl(),
    building: new FormControl(),
    capacity: new FormControl(),
    campus: new FormControl(),
  });

  // add New Form Api
  async onSubmit() {
    if (this.venueDetails) {
      const res = await this._admin.updateVenue(
        this.venueDetails.id,
        this.Form.value.name,
        this.Form.value.building,
        this.Form.value.capacity,
        this.Form.value.campus,
      );
      if (res) {
        this.router.navigate(['admin/settings/venue']);
      }
    } else {
      console.log(this.Form.value);
      const res = await this._admin.addVenue(
        this.Form.value.name,
        this.Form.value.building,
        this.Form.value.capacity,
        this.Form.value.campus,
      );
      if (res) {
        this.router.navigate(['admin/settings/venue']);
      }
    }
  }
}
