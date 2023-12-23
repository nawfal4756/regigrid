import { Component, Input } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { AddStudyPlanCourseDialogueComponent } from '../add-study-plan-course-dialogue/add-study-plan-course-dialogue.component';
import { MatTableDataSource } from '@angular/material/table';
import { StudyPlanCourseModel } from 'types';
import { AdminService } from 'src/app/core/services/api/admin.service';
import { AdminMappingService } from 'src/app/core/services/mappingService/admin-mapping.service';

@Component({
  selector: 'app-semester-dynamic-table',
  templateUrl: './semester-dynamic-table.component.html',
  styleUrls: ['./semester-dynamic-table.component.scss']
})
export class SemesterDynamicTableComponent {
  courseId: string;
  //displayedColumns: string[] = ['courseCode', 'courseName', 'creditHours', 'courseType', 'actions'];
  displayedColumns: string[] = [];
  @Input() semesterId: number;
  @Input() studyPlanId: number;
  @Input() studyPlanCourseList: any = [];

  constructor(public dialog: MatDialog,
    private _admin: AdminService,
    private _mapping: AdminMappingService
    ) {
  
  }

  ngOnInit(){
    this.getList();
  }

  async getList(){
    const res = await this._admin.getStudyPlanCourse(this.studyPlanId);
    console.log(res);
    if (res) {
      this.studyPlanCourseList = res;
    }
    console.log(this.studyPlanCourseList);
  }

  openDialog(): void {
    const dialogRef = this.dialog.open(AddStudyPlanCourseDialogueComponent, {
      data: {courseId: this.courseId},
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed');
      this.courseId = result;
      this.AddNewStudyPlanCourse();
      console.log(this.courseId);
    });
  }

  async AddNewStudyPlanCourse()
  {
    const res = await this._admin.addStudyPlanCourse(this.semesterId,this.studyPlanId, this.courseId);
      if(res){
        //this.router.navigate(['admin/settings/studyPlan']);
      }
  }
  
  async onDelete(element: any) {
    console.log(element);
    //const res= await this._admin.deleteStudyPlan(element.id);
    //if(res){
    //  this.getList();
    //} 
  
  }
}
