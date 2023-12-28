import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AdminService } from 'src/app/core/services/api/admin.service';
import { AdminMappingService } from 'src/app/core/services/mappingService/admin-mapping.service';
import { BatchModel } from 'types';

@Component({
  selector: 'app-batch-form',
  templateUrl: './batch-form.component.html',
  styleUrls: ['./batch-form.component.scss'],
})
export class BatchFormComponent {
  batchDetails: any;
  formHeading: string;
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private _admin: AdminService,
    private _mapping: AdminMappingService,
  ) {
    this.formHeading = 'Add new batch record';
  }

  batchForm = new FormGroup({
    batch: new FormControl(),
  });

  ngOnInit() {
    this.route.queryParams.subscribe(async (params) => {
      if (params) {
        this.getList(params['id']);
      }
    });
  }

  async getList(id: string) {
    try {
      const res = await this._admin.getBatchById(id);
      if (res) {
        this.formHeading = 'Edit batch record';
        this.batchDetails = this._mapping.mapBatch(res);
      }
    } catch (error) {
      console.error('Error fetching batch details:', error);
    }
  }

  // add New Form Api
  async onSubmit() {
    if (this.batchDetails) {
      const res = await this._admin.updateBatch(
        this.batchDetails.id,
        this.batchForm.value.batch,
      );
      if (res) {
        this.router.navigate(['admin/settings/batch']);
      }
    } else {
      console.log(this.batchForm.value.batch);
      const res = await this._admin.addBatches(this.batchForm.value.batch);
      if (res) {
        this.router.navigate(['admin/settings/batch']);
      }
    }
  }
}
