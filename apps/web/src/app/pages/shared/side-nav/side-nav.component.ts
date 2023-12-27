import { Component, ViewChild } from '@angular/core';
import { MatSidenav } from '@angular/material/sidenav';
import { BooleanStateService } from '../../../core/services/boolean-state.service';
import { ActivatedRoute, Router } from '@angular/router';


@Component({
  selector: 'app-side-nav',
  templateUrl: './side-nav.component.html',
  styleUrls: ['./side-nav.component.scss']
})
export class SideNavComponent {
  @ViewChild('sidenav') sidenav: MatSidenav | undefined;
  isExpanded = true;
  showSubmenu: boolean = false;
  isShowing = false;
  isSidenavOpened: boolean = true;
  showSubSubMenu: boolean = false;

  

  constructor(private booleanStateService: BooleanStateService ,private router: Router) {
    this.booleanStateService.booleanState$.subscribe(newState => {
      this.isSidenavOpened = newState; 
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

  SelectCourseClicked(){
    this.router.navigate(['admin/settings/courseSelect']);
  }

  SelectCourseRegistrationClicked(){
    this.router.navigate(['admin/settings/courseRegistration']);
  }

  BatchClicked(){
    // console.log('Batch Clicked');
    this.router.navigate(['admin/settings/batch']);

  }

  SemesterClicked(){
    this.router.navigate(['admin/settings/semester']);
  }

  CampusClicked(){
    this.router.navigate(['admin/settings/campus']);
  }

  CityClicked(){
    this.router.navigate(['admin/settings/city']);
  }

  DomainClicked(){
    this.router.navigate(['admin/settings/domain']);
  }

  DayClicked(){
    this.router.navigate(['admin/settings/day']);
  }

  CourseClicked(){
    this.router.navigate(['admin/settings/course']);
  }

  StudentClicked(){
    this.router.navigate(['admin/settings/student']);
  }

  TeacherClicked(){
    this.router.navigate(['admin/settings/teacher']);
  }

  VenueClicked(){
    this.router.navigate(['admin/settings/venue']);
  }

  RolesClicked(){
    this.router.navigate(['admin/settings/roles']);
  }

  SlotClicked(){
    this.router.navigate(['admin/settings/slot']);
  }

  StudyPlanClicked(){
    this.router.navigate(['admin/settings/studyPlan']);
  }
}
