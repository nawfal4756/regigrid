import { Component, Inject } from '@angular/core';
import {
  MatDialog,
  MAT_DIALOG_DATA,
  MatDialogRef,
  MatDialogTitle,
  MatDialogContent,
  MatDialogActions,
  MatDialogClose,
} from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import { CourseModel } from 'types';
import { AdminService } from 'src/app/core/services/api/admin.service';
import { AdminMappingService } from 'src/app/core/services/mappingService/admin-mapping.service';
import { FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-add-study-plan-course-dialogue',
  templateUrl: './add-study-plan-course-dialogue.component.html',
  styleUrls: ['./add-study-plan-course-dialogue.component.scss']
})
export class AddStudyPlanCourseDialogueComponent {

  selectedCourseId: string;
  courseList: MatTableDataSource<CourseModel>;
  constructor(
    public dialogRef: MatDialogRef<AddStudyPlanCourseDialogueComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,private _admin: AdminService,    
    private _mapping: AdminMappingService
  ) {
    this.courseList = new MatTableDataSource<CourseModel>();
  }

  async ngOnInit() {
    await this.getList();
  }

  addCourseDialog = new FormGroup({
    courseId: new FormControl(),
  });

  async getList() {
    const res = await this._admin.getCourses();
    if (res) {
      const tempCourse: CourseModel[] = res.map(item => this._mapping.mapCourse(item));
      this.courseList.data = tempCourse;
    }

    console.log(this.courseList.data);
  }

  onCancelClick(): void {
    console.log(this.selectedCourseId);
    this.dialogRef.close();
  }
  }
