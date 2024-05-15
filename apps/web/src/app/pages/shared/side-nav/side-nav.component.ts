import { Component, ViewChild, effect } from '@angular/core';
import { MatSidenav } from '@angular/material/sidenav';
import { BooleanStateService } from '../../../core/services/boolean-state.service';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from 'src/app/core/services/auth.service';

@Component({
  selector: 'app-side-nav',
  templateUrl: './side-nav.component.html',
  styleUrls: ['./side-nav.component.scss'],
})
export class SideNavComponent {
  @ViewChild('sidenav') sidenav: MatSidenav | undefined;
  isExpanded = true;
  showSubmenu: boolean = false;
  isShowing = false;
  isSidenavOpened: boolean = true;
  showSubSubMenu: boolean = false;
  isrole: string = null;

  constructor(
    private booleanStateService: BooleanStateService,
    private router: Router,
    private authService: AuthService,
  ) {
    this.booleanStateService.booleanState$.subscribe((newState) => {
      this.isSidenavOpened = newState;
    });
    effect(() => {
      if (this.authService.user().role === 'ADMIN') {
        this.isrole = 'admin';
      } else if (this.authService.user().role === 'STUDENT') {
        this.isrole = 'student';
      }
    });
  }

  mouseenter() {
    if (!this.isExpanded) {
      this.isShowing = true;
    }
  }

  mouseleave() {
    if (!this.isExpanded) {
      this.isShowing = false;
    }
  }

  SelectCourseClicked() {
    this.router.navigate(['admin/courseSelect']);
  }

  SelectCourseRegistrationClicked() {
    this.router.navigate(['/student/courseregistration']);
  }

  BatchClicked() {
    // console.log('Batch Clicked');
    this.router.navigate(['admin/batch']);
  }

  SemesterClicked() {
    this.router.navigate(['admin/semester']);
  }

  SectionClicked() {
    this.router.navigate(['admin/section']);
  }

  CampusClicked() {
    this.router.navigate(['admin/campus']);
  }

  CityClicked() {
    this.router.navigate(['admin/city']);
  }

  DomainClicked() {
    this.router.navigate(['admin/domain']);
  }

  DayClicked() {
    this.router.navigate(['admin/day']);
  }

  CourseClicked() {
    this.router.navigate(['admin/course']);
  }

  StudentClicked() {
    this.router.navigate(['admin/student']);
  }

  TeacherClicked() {
    this.router.navigate(['admin/teacher']);
  }

  VenueClicked() {
    this.router.navigate(['admin/venue']);
  }

  RolesClicked() {
    this.router.navigate(['admin/roles']);
  }

  SlotClicked() {
    this.router.navigate(['admin/slot']);
  }

  StudyPlanClicked() {
    this.router.navigate(['admin/studyPlan']);
  }

  TimetableClicked() {
    this.router.navigate(['admin/timetablegrid']);
  }
}
