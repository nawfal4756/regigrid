import { ChangeDetectorRef, Component } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import { AdminService } from 'src/app/core/services/api/admin.service';
import { AdminMappingService } from 'src/app/core/services/mappingService/admin-mapping.service';
import { FormControl, FormGroup } from '@angular/forms';
import {
  Batch,
  Domain,
  StudyPlanCourse,
  StudyPlanElective,
} from 'src/app/core/models';

@Component({
  selector: 'app-study-plan-form',
  templateUrl: './study-plan-form.component.html',
  styleUrls: ['./study-plan-form.component.scss'],
})
export class StudyPlanFormComponent {
  domainList: MatTableDataSource<Domain>;
  batchList: MatTableDataSource<Batch>;
  studyPlanCourses: StudyPlanCourse[];
  studyPlanElective: StudyPlanElective[];
  studyPlanDetails: any;
  isEditMode: boolean = false;
  studyPlanId: number;
  numberOfSemesters: number = 8;
  formHeading: string;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private _admin: AdminService,
    private _mapping: AdminMappingService,
    private _cdr: ChangeDetectorRef,
  ) {
    this.domainList = new MatTableDataSource<Domain>();
    this.batchList = new MatTableDataSource<Batch>();
    this.studyPlanCourses = [];
    this.studyPlanElective = [];
    this.formHeading = 'Add new study plan record';
  }

  studyPlanForm = new FormGroup({
    shortForm: new FormControl(),
    batchId: new FormControl(),
    minCreditHours: new FormControl(),
  });

  async ngOnInit() {
    await this.getList();
    console.log(this.isEditMode);
    this.route.queryParams.subscribe(async (params) => {
      if (params) {
        this.getStudyPlan(params['id']);
      }
    });
  }

  async reloadStudyPlan(studyPlanId) {
    console.log('Reload called!');
    await this.getList();
    console.log(this.isEditMode);
    this.route.queryParams.subscribe(async (params) => {
      if (params) {
        this.getStudyPlan(params['id']);
      }
    });
  }

  async getStudyPlan(id: number) {
    try {
      const res = await this._admin.getStudyPlanById(id);
      if (res) {
        this.formHeading = 'Edit study plan record';
        this.studyPlanDetails = this._mapping.mapStudyPlan(res);
        console.log(this.studyPlanDetails);
        this.studyPlanId = id;
        this.studyPlanForm.patchValue({
          shortForm: this.studyPlanDetails.shortForm,
          batchId: this.studyPlanDetails.batchId,
          minCreditHours: this.studyPlanDetails.minCreditHours,
        });
        this.studyPlanForm.updateValueAndValidity();
        const res2 = await this._admin.getStudyPlanElective(id);
        const res1 = await this._admin.getStudyPlanCourse(id);
        if (res1) {
          const tempStudyPlanCourse: StudyPlanCourse[] = res1.map((item) =>
            this._mapping.mapStudyPlanCourse(item),
          );
          this.studyPlanCourses = tempStudyPlanCourse;
        }
        if (res2) {
          const tempStudyPlanElective: StudyPlanElective[] = res2.map(
            (item) => this._mapping.mapStudyPlanElective(item),
          );
          this.studyPlanElective = tempStudyPlanElective;
        }
        console.log(this.studyPlanCourses);
        console.log(this.studyPlanElective);
        this.isEditMode = true;
        console.log(this.isEditMode);
        this._admin.updatedValue.emit();
        this._cdr.detectChanges();
      }
    } catch (error) {
      console.error('Error fetching study plan details:', error);
    }
  }

  async getList() {
    const res1 = await this._admin.getDomain();
    const res2 = await this._admin.getBatches();
    if (res2) {
      const tempBatch: Batch[] = res2.map((item) =>
        this._mapping.mapBatch(item),
      );
      this.batchList.data = tempBatch;
    }

    if (res1) {
      const tempDomain: Domain[] = res1.map((item) =>
        this._mapping.mapDomain(item),
      );
      this.domainList.data = tempDomain;
    }

    console.log(this.batchList.data);
    console.log(this.domainList.data);
  }

  // add New Form Api
  async onSubmit() {
    if (this.studyPlanDetails) {
      const res = await this._admin.updateStudyPlan(
        this.studyPlanDetails.id,
        this.studyPlanForm.value.shortForm,
        this.studyPlanForm.value.batchId,
        this.studyPlanForm.value.minCreditHours,
      );
      if (res) {
        this.router.navigate(['admin/settings/studyPlan']);
      }
    } else {
      console.log(this.studyPlanForm.value);
      const res = await this._admin.addStudyPlan(
        this.studyPlanForm.value.shortForm,
        this.studyPlanForm.value.batchId,
        this.studyPlanForm.value.minCreditHours,
      );
      if (res) {
        this.router.navigate(['admin/settings/studyPlan']);
      }
    }
  }
}
