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
import { CourseModel, StudyPlanCourseModel } from 'types';
import { AdminService } from 'src/app/core/services/api/admin.service';
import { AdminMappingService } from 'src/app/core/services/mappingService/admin-mapping.service';
import { FormControl, FormGroup } from '@angular/forms';
import { Observable } from 'rxjs';
import { startWith, map } from 'rxjs/operators';

@Component({
  selector: 'app-add-study-plan-course-dialogue',
  templateUrl: './add-study-plan-course-dialogue.component.html',
  styleUrls: ['./add-study-plan-course-dialogue.component.scss'],
})
export class AddStudyPlanCourseDialogueComponent {
  selectedCourseId: string;
  courseList: CourseModel[];
  filteredCourses: Observable<CourseModel[]>;
  //studyPlanCourses: StudyPlanCourseModel[];
  constructor(
    public dialogRef: MatDialogRef<AddStudyPlanCourseDialogueComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _admin: AdminService,
    private _mapping: AdminMappingService,
  ) {
    console.log('constructor');
    this.courseList = [];
  }

  private _filterCourses(code: string): CourseModel[] {
    const filterValue = code.toLowerCase();
    return this.courseList.filter(
      (course) =>
        course.code.toLowerCase().includes(filterValue) ||
        course.name.toLowerCase().includes(filterValue),
    );
  }

  public filterCourses() {
    this.filteredCourses = this.addCourseDialog.controls[
      'courseId'
    ].valueChanges.pipe(
      startWith(''),
      map((value) =>
        typeof value === 'string'
          ? value
          : value.code || typeof value === 'string'
          ? value
          : value.name,
      ),
      map((code) =>
        code ? this._filterCourses(code) : this.courseList.slice(),
      ),
    );
  }
  async ngOnInit() {
    console.log('initializer');
    await this.getList();
    this.filterCourses();
  }

  addCourseDialog = new FormGroup({
    courseId: new FormControl(),
  });

  public optionSelected(event: any) {
    this.selectedCourseId = event.option.value;
    this.addCourseDialog.controls['courseId'].setValue(this.selectedCourseId);
  }

  async getList() {
    console.log(this.data.studyPlanCourses);
    const res = await this._admin.getCourses();
    if (res) {
      const tempCourse: CourseModel[] = res.map((item) =>
        this._mapping.mapCourse(item),
      );
      this.courseList = tempCourse;
      this.courseList = this.courseList.filter(
        (course) =>
          !this.data.studyPlanCourses.some(
            (studyPlanCourse) => studyPlanCourse.courseId === course.code,
          ),
      );
    }

    console.log(this.courseList);
  }

  onCancelClick(): void {
    console.log(this.selectedCourseId);
    this.dialogRef.close();
  }
}
