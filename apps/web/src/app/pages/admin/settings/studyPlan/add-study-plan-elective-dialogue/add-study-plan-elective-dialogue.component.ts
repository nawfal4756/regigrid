import { Component, Inject } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import { Observable, map, startWith } from 'rxjs';
import { CourseType, StudyPlanElective } from 'src/app/core/models';
import { AdminService } from 'src/app/core/services/api/admin.service';
import { AdminMappingService } from 'src/app/core/services/mappingService/admin-mapping.service';

@Component({
  selector: 'app-add-study-plan-elective-dialogue',
  templateUrl: './add-study-plan-elective-dialogue.component.html',
  styleUrls: ['./add-study-plan-elective-dialogue.component.scss']
})
export class AddStudyPlanElectiveDialogueComponent {
selectedElectiveId: string;
electiveList: StudyPlanElective[];
filteredElectives: Observable<StudyPlanElective[]>;
courseTypeList: CourseType[];
constructor(
  public dialogRef: MatDialogRef<AddStudyPlanElectiveDialogueComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _admin: AdminService,
    private _mapping: AdminMappingService,
) {
  this.electiveList = [];
  this.courseTypeList = [];
}

private _filterElectives(code: string): StudyPlanElective[] {
  const filterValue = code.toLowerCase();
  return this.electiveList.filter(
    (studyPlanElective) =>
      studyPlanElective.courseType.name.toLowerCase().includes(filterValue)
  );
}

/*public filterElectives() {
  this.filteredElectives = this.addElectiveDialogue.controls[
    'courseTypeId'
  ].valueChanges.pipe(
    startWith(''),
    map((value) =>
      typeof value === 'string'
        ? value
        : (value as any).courseType.name || typeof value === 'string'
    ),
    map((courseType.name) =>
      code ? this._filterElectives(code) : this.electiveList.slice(),
    ),
  );
}*/

async ngOnInit() {
  console.log('initializer');
  //await this.getList();
  //this.filterElectives();
  this.getCourseTypes();
}

addElectiveDialog = new FormGroup({
  courseTypeId: new FormControl(),
});

public optionSelected(event: any) {
  this.selectedElectiveId = event.option.value;
  this.addElectiveDialog.controls['courseTypeId'].setValue(this.selectedElectiveId);
}

async getList() {
  console.log(this.data.studyPlanElectives);
  const res = await this._admin.getStudyPlanElectives();
  if (res) {
    const tempElective: StudyPlanElective[] = res.map((item) =>
      this._mapping.mapStudyPlanElective(item),
    );
    this.electiveList = tempElective;
    this.electiveList = this.electiveList.filter(
      (elective) =>
        !this.data.studyPlanElectives.some(
          (studyPlanElective) => studyPlanElective.courseTypeId === elective.courseTypeId,
        ),
    );
  }

  console.log(this.electiveList);
}

async getCourseTypes() {
  const res = await this._admin.getCourseTypes();
  if (res) {
    const temp: CourseType[] = res.map((item) =>
      this._mapping.mapCourseType(item),
    );
    this.courseTypeList = temp;
    this.courseTypeList = this.courseTypeList.filter(
      (courseType) =>
        !this.data.studyPlanElectives.some(
          (studyPlanElective) => studyPlanElective.courseTypeId === courseType.id,
        ),
    );
  }
}

onCancelClick(): void {
  console.log(this.selectedElectiveId);
  this.dialogRef.close();
}
}
