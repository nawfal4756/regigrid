import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { Batch } from 'src/app/core/models';
import { AdminService } from 'src/app/core/services/api/admin.service';
import { AdminMappingService } from 'src/app/core/services/mappingService/admin-mapping.service';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss'],
})
export class StudentFormComponent {
  batchList: MatTableDataSource<Batch>;
  formHeading: string;

  constructor(
    private router: Router,
    private _admin: AdminService,
    private _mapping: AdminMappingService,
  ) {
    this.batchList = new MatTableDataSource<Batch>();
    this.formHeading = 'Add new student record';
  }

  async ngOnInit() {
    await this.getList();
  }

  async getList() {
    const res = await this._admin.getBatches();
    if (res) {
      const tempBatch: Batch[] = res.map((item) => this._mapping.mapCity(item));
      this.batchList.data = tempBatch;
    }
  }

  Form = new FormGroup({
    rollNumber: new FormControl(),
    name: new FormControl(),
    email: new FormControl(),
    batch: new FormControl(),
    cgpa: new FormControl(),
  });

  // add New Form Api
  onSubmit() {
    console.log(this.Form.value);
    this.router.navigate(['admin/settings/student']);
  }
}
