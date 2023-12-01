import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators  } from '@angular/forms';
import {  Router } from '@angular/router';
import { AdminService } from 'src/app/core/services/api/admin.service';

@Component({
  selector: 'app-batch-form',
  templateUrl: './batch-form.component.html',
  styleUrls: ['./batch-form.component.scss']
})
export class BatchFormComponent {

  constructor(private router: Router,private _admin: AdminService){}

  batchForm = new FormGroup({
    batch: new FormControl()
  })

  // add New Form Api 
  async onSubmit(){
    console.log(this.batchForm.value.batch);
    const res = await this._admin.addBatches(this.batchForm.value.batch);
    if(res){
      this.router.navigate(['admin/settings/batch']);
    }
  }

}
