import { Component } from '@angular/core';
import { ThemePalette } from '@angular/material/core';
import { ProgressSpinnerMode } from '@angular/material/progress-spinner';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { StudyPlan } from 'src/app/core/models';
import { AdminService } from 'src/app/core/services/api/admin.service';
import { AdminMappingService } from 'src/app/core/services/mappingService/admin-mapping.service';

@Component({
  selector: 'app-study-plan-list',
  templateUrl: './study-plan-list.component.html',
  styleUrls: ['./study-plan-list.component.scss'],
})
export class StudyPlanListComponent {
  color: ThemePalette = 'primary';
  mode: ProgressSpinnerMode = 'indeterminate';
  value = 50;
  displayedColumns: string[] = ['domain', 'batch', 'minCreditHours', 'actions'];
  studyPlanList: MatTableDataSource<StudyPlan>;
  isLoading: boolean = true;

  constructor(
    private router: Router,
    private _admin: AdminService,
    private _mapping: AdminMappingService,
  ) {
    this.studyPlanList = new MatTableDataSource<StudyPlan>();
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.studyPlanList.filter = filterValue.trim().toLowerCase();
  }

  ngOnInit() {
    this.getList();
  }

  async getList() {
    const res = await this._admin.getStudyPlan();
    console.log(res);
    if (res) {
      const tempStudyPlan: StudyPlan[] = res.map((item) =>
        this._mapping.mapStudyPlan(item),
      );
      this.studyPlanList.data = tempStudyPlan;
    }
    console.log(this.studyPlanList);
    this.isLoading = false;
  }

  AddNew() {
    this.router.navigate(['admin/settings/studyPlan/form']);
  }

  async onDelete(element: any) {
    console.log(element);
    const res = await this._admin.deleteStudyPlan(element.id);
    if (res) {
      this.getList();
    }
  }

  onEdit(element: any) {
    this.router.navigate(['admin/settings/studyPlan/form'], {
      queryParams: { id: element.id },
    });
  }
}
