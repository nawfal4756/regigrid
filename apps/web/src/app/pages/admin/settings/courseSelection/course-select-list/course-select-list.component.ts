import { ChangeDetectorRef, Component } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { AdminService } from 'src/app/core/services/api/admin.service';
import { AdminMappingService } from 'src/app/core/services/mappingService/admin-mapping.service';
import { CourseSelectionDialogueBoxComponent } from '../course-selection-dialogue-box/course-selection-dialogue-box.component';
import { MatDialog } from '@angular/material/dialog';
import { ThemePalette } from '@angular/material/core';
import { ProgressSpinnerMode } from '@angular/material/progress-spinner';
import { Domain } from 'src/app/core/models';

@Component({
  selector: 'app-course-select-list',
  templateUrl: './course-select-list.component.html',
  styleUrls: ['./course-select-list.component.scss'],
})
export class CourseSelectListComponent {
  color: ThemePalette = 'primary';
  mode: ProgressSpinnerMode = 'indeterminate';
  value = 50;
  isLoading: boolean = true;
  displayedColumns: string[] = [
    'position',
    'Course code',
    'Course name',
    'Semester',
    'actions',
  ];
  courseSelectionList: any;
  domainList: MatTableDataSource<Domain>;
  count: number = 1; // Start from 1 or any initial count
  domainShortform: string = '';

  // Function to increment count
  incrementCount(): void {
    this.count++;
  }

  coursesData = [
    {
      courseCode: 'CSE101',
      courseName: 'Introduction to Computer Science',
      semester: 'Spring 2023',
      shortForm: 'SE',
    },
    {
      courseCode: 'ENG201',
      courseName: 'Advanced English Literature',
      semester: 'Fall 2023',
      shortForm: 'AI',
    },
    {
      courseCode: 'MAT305',
      courseName: 'Linear Algebra',
      semester: 'Spring 2024',
      shortForm: 'CS',
    },
    {
      courseCode: 'BIO202',
      courseName: 'Cell Biology',
      semester: 'Fall 2023',
      shortForm: 'CYS',
    },
    {
      courseCode: 'HIS150',
      courseName: 'World History',
      semester: 'Spring 2023',
      shortForm: 'SE',
    },
  ];

  constructor(
    private router: Router,
    private _mapping: AdminMappingService,
    public dialog: MatDialog,
    private _admin: AdminService,
    private _cdr: ChangeDetectorRef,
  ) {
    this.domainList = new MatTableDataSource<Domain>();
  }

  async ngOnInit() {
    await this.getDomains();
  }

  async getDomains() {
    const res = await this._admin.getDomain();
    console.log(res);
    if (res) {
      const temp: Domain[] = res.map((item) => this._mapping.mapDomain(item));
      this.domainList.data = temp;
    }
  }

  onDomainSelected(domainShortForm: string) {
    console.log(domainShortForm);
    this.domainShortform = domainShortForm;
    this.getList(domainShortForm);
  }

  async getList(domainShortForm: string) {
    // const res = await this._admin.getCourseSemester(domainShortForm);
    // console.log(res);
    // if (res) {
    // const tempCourse: CourseModel[] = res.map(item => this._mapping.mapCourse(item));
    // this.courseSelectionList = res;
    // }

    this.courseSelectionList = this.coursesData.filter((item) => {
      return item.shortForm === domainShortForm;
    });

    console.log(this.courseSelectionList);
    this.isLoading = false;
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.courseSelectionList.filter = filterValue.trim().toLowerCase();
  }

  openDialog(): void {
    if (this.domainShortform === '') {
      console.log('CANNOT ADD NEW COURSE ');
      return;
    }
    const dialogRef = this.dialog.open(CourseSelectionDialogueBoxComponent, {
      data: {
        CourseSemester: this.coursesData,
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      // console.log('The dialog was closed');
      // console.log(result);
      if (result !== undefined) {
        // this.courseId = result;
        this.AddNewCourseSemester(result);
        // console.log(this.courseId);
        // console.log(this.studyPlanId);
      }
    });
  }

  async AddNewCourseSemester(courseId: string) {
    console.log(
      'This is Course code and this is Domain shortform ',
      courseId + '  ' + this.domainShortform,
    );
    const res = this._admin.addCourseSemester(courseId, this.domainShortform);
    if (res) {
    }
  }

  async onDelete(element: any) {
    console.log(element.courseCode);
    const res = await this._admin.deleteCourseSemester(element.courseCode);
    if (res) {
      // this.getList();
    }
  }
}
