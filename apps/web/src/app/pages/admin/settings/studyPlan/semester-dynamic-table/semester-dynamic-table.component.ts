import {
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  Output,
  SimpleChanges,
  Type,
} from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { AddStudyPlanCourseDialogueComponent } from '../add-study-plan-course-dialogue/add-study-plan-course-dialogue.component';
import { MatTableDataSource } from '@angular/material/table';
import { StudyPlanCourseModel } from 'types';
import { AdminService } from 'src/app/core/services/api/admin.service';
import { AdminMappingService } from 'src/app/core/services/mappingService/admin-mapping.service';

@Component({
  selector: 'app-semester-dynamic-table',
  templateUrl: './semester-dynamic-table.component.html',
  styleUrls: ['./semester-dynamic-table.component.scss'],
})
export class SemesterDynamicTableComponent {
  courseId: string;
  studyPlanCourseList: MatTableDataSource<StudyPlanCourseModel>;
  //displayedColumns: string[] = [
  //'courseCode',
  //'courseName',
  //'creditHours',
  //'courseType',
  // 'actions',
  //];
  @Input() semesterId: number;
  @Input() studyPlanCourses: StudyPlanCourseModel[];
  @Input() studyPlanId: number;
  @Output() studyPlanCourseUpdated = new EventEmitter();

  constructor(
    public dialog: MatDialog,
    private _admin: AdminService,
    private _mapping: AdminMappingService,
    private _cdr: ChangeDetectorRef,
  ) {
    this.studyPlanCourseList = new MatTableDataSource<StudyPlanCourseModel>();
  }

  ngOnInit() {
    this.filterData();
    this._admin.updatedValue.subscribe((value) => {
      this.filterData();
    });
  }

  ngOnChanges(changes: SimpleChanges) {
    this.filterData();
  }

  openDialog(): void {
    const dialogRef = this.dialog.open(AddStudyPlanCourseDialogueComponent, {
      data: {
        courseId: this.courseId,
        studyPlanCourses: this.studyPlanCourses,
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      console.log('The dialog was closed');
      console.log(result);
      if (result !== undefined && result !== null) {
        this.courseId = result;
        this.AddNewStudyPlanCourse();
        console.log(this.courseId);
        console.log(this.studyPlanId);
      }
    });
  }

  filterData(): void {
    if (this.studyPlanCourses !== null) {
      const filteredStudyPlanCourses = this.studyPlanCourses?.filter(
        (item) => item.semesterNumber == this.semesterId,
      );

      this.studyPlanCourseList.data = filteredStudyPlanCourses;
      this._cdr.detectChanges();
    }
  }

  async AddNewStudyPlanCourse() {
    const res = await this._admin.addStudyPlanCourse(
      this.semesterId,
      Number(this.studyPlanId),
      this.courseId,
    );
    if (res) {
      console.log('Completed');
      this.studyPlanCourseUpdated.emit(Number(this.studyPlanId));
      //this.router.navigate(['admin/settings/studyPlan']);
    }
  }

  async onDelete(element: any) {
    const res = await this._admin.deleteStudyPlanCourse(
      element.studyPlanId,
      element.courseId,
    );
    if (res) {
      console.log('Deleted');
      this.studyPlanCourseUpdated.emit(Number(this.studyPlanId));
      //this.getList();
    }
  }
}
