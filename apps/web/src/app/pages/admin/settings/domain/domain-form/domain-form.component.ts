import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AdminService } from 'src/app/core/services/api/admin.service';
import { AdminMappingService } from 'src/app/core/services/mappingService/admin-mapping.service';

@Component({
  selector: 'app-domain-form',
  templateUrl: './domain-form.component.html',
  styleUrls: ['./domain-form.component.scss'],
})
export class DomainFormComponent {
  domainDetails: any;
  formHeading: string;
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private _admin: AdminService,
    private _mapping: AdminMappingService,
  ) {
    this.formHeading = 'Add new domain record';
  }

  async ngOnInit() {
    this.route.queryParams.subscribe(async (params) => {
      if (params) {
        console.log(params);
        this.getDomain(params['id']);
      }
    });
  }

  async getDomain(code: string) {
    try {
      const res = await this._admin.getDomainById(code);
      if (res) {
        this.formHeading = 'Edit domain record';
        this.domainDetails = this._mapping.mapDomain(res);
        console.log(this.domainDetails);
      }
    } catch (error) {
      console.error('Error fetching city details:', error);
    }
  }

  Form = new FormGroup({
    domainName: new FormControl(),
    shortForm: new FormControl(),
  });

  // add New Form Api
  async onSubmit() {
    if (this.domainDetails) {
      const res = await this._admin.updateDomain(
        this.domainDetails.shortForm,
        this.Form.value.domainName,
        this.Form.value.shortForm,
      );
      if (res) {
        this.router.navigate(['admin/settings/domain']);
      }
    } else {
      console.log(this.Form.value);
      const res = await this._admin.addDomain(
        this.Form.value.domainName,
        this.Form.value.shortForm,
      );
      if (res) {
        this.router.navigate(['admin/settings/domain']);
      }
    }
  }
}
