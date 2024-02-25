import { Component } from '@angular/core';
import {
  FormGroup,
  FormControl,
  Validators,
  FormBuilder,
} from '@angular/forms';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import { Campus } from 'src/app/core/models';
import { AdminService } from 'src/app/core/services/api/admin.service';
import { AdminMappingService } from 'src/app/core/services/mappingService/admin-mapping.service';

@Component({
  selector: 'app-venue-form',
  templateUrl: './venue-form.component.html',
  styleUrls: ['./venue-form.component.scss'],
})
export class VenueFormComponent {
  buildings: string[] = [];
  campusList: MatTableDataSource<Campus>;
  formHeading: string;
  venueDetails: any;
  venueForm: FormGroup; // Renamed to follow standard naming conventions

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private formBuilder: FormBuilder,
    private _admin: AdminService,
    private _mapping: AdminMappingService,
  ) {
    this.campusList = new MatTableDataSource<Campus>();
    this.formHeading = 'Add new venue record';
  }

  ngOnInit() {
    this.buildings = ['CS-Building', 'EE-Building'];
    this.initializeForm();
    this.getList();
    this.route.queryParams.subscribe(async (params) => {
      if (params) {
        await this.getVenue(params['id']);
        this.setDefaultCampus(); // Set default campus after getting venue details
      }
    });
  }

  initializeForm() {
    this.venueForm = this.formBuilder.group({
      name: [''],
      building: [''],
      capacity: ['', Validators.required], // Required field
      campus: ['', Validators.required], // Required field
    });
  }

  async getVenue(id: string) {
    try {
      const res = await this._admin.getVenueById(id);
      if (res) {
        this.formHeading = 'Edit venue record';
        this.venueDetails = this._mapping.mapVenue(res);
      }
    } catch (error) {
      console.error('Error fetching venue details:', error);
    }
  }

  async getList() {
    const res = await this._admin.getCampus();
    if (res) {
      const tempCampus: Campus[] = res.map((item) =>
        this._mapping.mapCampus(item),
      );
      this.campusList.data = tempCampus;
    }
  }

  setDefaultCampus() {
    if (this.venueDetails && this.venueDetails.campusId) {
      this.venueForm.patchValue({ campus: this.venueDetails.campusId });
    }
  }

  // add New Form Api
  async onSubmit() {
    if (this.venueDetails) {
      const res = await this._admin.updateVenue(
        this.venueDetails.id,
        this.venueForm.value.name,
        this.venueForm.value.building,
        this.venueForm.value.capacity,
        this.venueForm.value.campus,
      );
      if (res) {
        this.router.navigate(['admin/settings/venue']);
      }
    } else {
      console.log(this.venueForm.value);
      const res = await this._admin.addVenue(
        this.venueForm.value.name,
        this.venueForm.value.building,
        this.venueForm.value.capacity,
        this.venueForm.value.campus,
      );
      if (res) {
        this.router.navigate(['admin/settings/venue']);
      }
    }
  }
}
