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
  selector: 'app-day-form',
  templateUrl: './day-form.component.html',
  styleUrls: ['./day-form.component.scss'],
})
export class DayFormComponent {
  campusList: MatTableDataSource<Campus>;
  dayDetails: any;
  formHeading: string;
  dayForm: FormGroup; // Renamed to follow standard naming conventions

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private formBuilder: FormBuilder,
    private _admin: AdminService,
    private _mapping: AdminMappingService,
  ) {
    this.campusList = new MatTableDataSource<Campus>();
    this.formHeading = 'Add new day record';
  }

  ngOnInit() {
    this.initializeForm();
    this.getList();
    this.route.queryParams.subscribe(async (params) => {
      if (params) {
        await this.getDay(params['id']);
        this.setDefaultCampus(); // Set default campus after getting day details
      }
    });
  }

  initializeForm() {
    this.dayForm = this.formBuilder.group({
      name: [''],
      campus: ['', Validators.required], // Required field
    });
  }

  async getDay(id: string) {
    try {
      const res = await this._admin.getDayById(id);
      if (res) {
        this.formHeading = 'Edit day record';
        this.dayDetails = this._mapping.mapDay(res);
      }
    } catch (error) {
      console.error('Error fetching day details:', error);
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
    if (this.dayDetails && this.dayDetails.campusId) {
      this.dayForm.patchValue({ campus: this.dayDetails.campusId });
    }
  }

  // add New Form Api
  async onSubmit() {
    if (this.dayDetails) {
      const res = await this._admin.updateDay(
        this.dayDetails.id,
        this.dayForm.value.name,
        this.dayForm.value.campus,
      );
      if (res) {
        this.router.navigate(['admin/settings/day']);
      }
    } else {
      console.log(this.dayForm.value);
      const res = await this._admin.addDay(
        this.dayForm.value.name,
        this.dayForm.value.campus,
      );
      if (res) {
        this.router.navigate(['admin/settings/day']);
      }
    }
  }
}
