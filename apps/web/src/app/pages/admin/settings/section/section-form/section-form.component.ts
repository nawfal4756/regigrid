import { NumberInput } from '@angular/cdk/coercion';
import { Component } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import { map, Observable, startWith } from 'rxjs';
import { CourseSemester, Teacher } from 'src/app/core/models';
import { AdminService } from 'src/app/core/services/api/admin.service';
import { AdminMappingService } from 'src/app/core/services/mappingService/admin-mapping.service';

@Component({
  selector: 'app-section-form',
  templateUrl: './section-form.component.html',
  styleUrls: ['./section-form.component.scss']
})
export class SectionFormComponent {
  sectionDetails: any;
  formHeading: string;
  selectedCourseId: CourseSemester;
  semesterCourseList: CourseSemester[];
  teacherList: Teacher[];
  filteredCourses: Observable<CourseSemester[]>;
  optionSelect: boolean;
  isEditMode: boolean;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private _admin: AdminService,
    private _mapping: AdminMappingService,
  ) {
    this.semesterCourseList = [];
    this.formHeading = 'Add new section record';
    this.optionSelect = false;
    this.isEditMode = false;
    this.teacherList = [];
  }

  async ngOnInit() {
    this.route.queryParams.subscribe(async (params) => {
      if (params) {
        console.log(params);
        this.getSection(params['id']);
      }
    });
    await this.getList();
    this.filterCourses();
    this.getTeacherList();
  }

  async getSection(id: number)
  {
    try{
      const res = await this._admin.getSectionById(id);
      if(res)
      {
        this.formHeading = 'Edit section record';
        this.sectionDetails = this._mapping.mapSection(res);
        this.isEditMode = true;
        this.optionSelect = true;
        console.log(this.sectionDetails);
        this.sectionDetails.id = id;
        this.selectCourse.patchValue({
          courseId: this.sectionDetails.courseSemesterId,
          teacherEmail: this.sectionDetails.teacherEmail,
          strength: this.sectionDetails.strength,
          availableSeats: this.sectionDetails.availableSeats,
          sectionName: this.sectionDetails.name,
        });
        this.selectCourse.updateValueAndValidity();
      }
    }
    catch(error)
    {
      console.error('Error fetching section details:', error);
    }
  }

  selectCourse = new FormGroup({
    courseId: new FormControl(),
    teacherEmail: new FormControl(),
    strength: new FormControl(),
    availableSeats: new FormControl(),
    sectionName: new FormControl(),
  });

  async getList() {
    const res = await this._admin.getCourseSemesters();
    console.log(res);
    if (res) {
      const tempCourseSemester: CourseSemester[] = res.map((item) =>
        this._mapping.mapCourseSemester(item),
      );
      this.semesterCourseList = tempCourseSemester;
      console.log("Mapped List", this.semesterCourseList)
    }
  }

  private _filterCourses(code: string): CourseSemester[] {
    const filterValue = code.toLowerCase();
    return this.semesterCourseList.filter(
      (course) =>
        course.courseId.toLowerCase().includes(filterValue) ||
        course.domainId.toLowerCase().includes(filterValue),
    );
  }

  public filterCourses() {
    this.filteredCourses = this.selectCourse.controls[
      'courseId'
    ].valueChanges.pipe(
      startWith(''),
      map((value) =>
        typeof value === 'string' 
          ? value
          : value.courseId || typeof value === 'string'
          ? value
          : value.domainId,
      ),
      map((courseId) =>
        courseId ? this._filterCourses(courseId) : this.semesterCourseList.slice(),
      ),
    );
  }

  displayFn(courseSemester: CourseSemester): string {
    return courseSemester.courseId ? courseSemester.courseId : '';
  }

  public optionSelected(event: any) {
    console.log(event)
    this.selectedCourseId = event.option.value;
    this.optionSelect = true;
    this.selectCourse.controls['courseId'].setValue(this.selectedCourseId);
    console.log(this.selectedCourseId);
  }

  async onSubmit() {
    if (this.sectionDetails) {
      const res = await this._admin.updateSection(
        this.sectionDetails.id,
        this.selectCourse.value.sectionName,
        this.selectCourse.value.courseId,
        this.selectCourse.value.teacherEmail,
        this.selectCourse.value.strength,
        this.selectCourse.value.availableSeats,
      );
      if (res) {
        this.router.navigate(['admin/section']);
      }
    } else {
      console.log(this.selectCourse.value);
      const res = await this._admin.addSection(
        this.selectCourse.value.sectionName,
        this.selectCourse.value.courseId,
        this.selectCourse.value.teacherEmail,
        this.selectCourse.value.strength,
        this.selectCourse.value.availableSeats,
      );
      if (res) {
        this.router.navigate(['admin/section']);
      }
    }
  }

  async getTeacherList() {
    const res = await this._admin.getTeacher();
    if (res) {
      const tempTeacherList: Teacher[] = res.map((item) =>
        this._mapping.mapTeacher(item),
      );
      this.teacherList = tempTeacherList;
      console.log(this.teacherList);
    }
  }
}
