import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

//Components
import { LoginComponent } from './pages/login/login.component';
import { AdminComponent } from './pages/admin/admin.component';
import { BatchListComponent } from './pages/admin/settings/batch/batch-list/batch-list.component';
import { CampusListComponent } from './pages/admin/settings/campus/campus-list/campus-list.component';
import { CityListComponent } from './pages/admin/settings/city/city-list/city-list.component';
import { CourseListComponent } from './pages/admin/settings/course/course-list/course-list.component';
import { StudentListComponent } from './pages/admin/settings/student/student-list/student-list.component';
import { TeacherListComponent } from './pages/admin/settings/teacher/teacher-list/teacher-list.component';
import { VenueListComponent } from './pages/admin/settings/venue/venue-list/venue-list.component';
import { DayListComponent } from './pages/admin/settings/day/day-list/day-list.component';
import { DomainListComponent } from './pages/admin/settings/domain/domain-list/domain-list.component';
import { RolesListComponent } from './pages/admin/settings/roles/roles-list/roles-list.component';
import { SlotListComponent } from './pages/admin/settings/slot/slot-list/slot-list.component';
import { StudyPlanListComponent } from './pages/admin/settings/studyPlan/study-plan-list/study-plan-list.component';
import { BatchFormComponent } from './pages/admin/settings/batch/batch-form/batch-form.component';
import { CampusFormComponent } from './pages/admin/settings/campus/campus-form/campus-form.component';
import { CityFormComponent } from './pages/admin/settings/city/city-form/city-form.component';
import { CourseFormComponent } from './pages/admin/settings/course/course-form/course-form.component';
import { StudentFormComponent } from './pages/admin/settings/student/student-form/student-form.component';
import { TeacherFormComponent } from './pages/admin/settings/teacher/teacher-form/teacher-form.component';
import { VenueFormComponent } from './pages/admin/settings/venue/venue-form/venue-form.component';
import { DayFormComponent } from './pages/admin/settings/day/day-form/day-form.component';
import { DomainFormComponent } from './pages/admin/settings/domain/domain-form/domain-form.component';
import { RolesFormComponent } from './pages/admin/settings/roles/roles-form/roles-form.component';
import { SlotFormComponent } from './pages/admin/settings/slot/slot-form/slot-form.component';
import { StudyPlanFormComponent } from './pages/admin/settings/studyPlan/study-plan-form/study-plan-form.component';
import { CourseSelectListComponent } from './pages/admin/settings/courseSelection/course-select-list/course-select-list.component';
import { SemesterListComponent } from './pages/admin/settings/semester/semester-list/semester-list.component';
import { SemesterFormComponent } from './pages/admin/settings/semester/semester-form/semester-form.component';
import { CourseRegistrationListComponent } from './pages/admin/settings/courseRegistration/course-registration-list/course-registration-list.component';

const routes: Routes = [
  {path: 'login', component: LoginComponent},
  {path:'admin' , component: AdminComponent},
  
  // list routes
  {path:'admin/settings/batch' , component:BatchListComponent},
  {path:'admin/settings/campus' , component:CampusListComponent},
  {path:'admin/settings/city' , component:CityListComponent},
  {path:'admin/settings/course' , component:CourseListComponent},
  {path:'admin/settings/student' , component:StudentListComponent},
  {path:'admin/settings/teacher' , component:TeacherListComponent},
  {path:'admin/settings/venue' , component:VenueListComponent},
  {path:'admin/settings/day' , component:DayListComponent},
  {path:'admin/settings/domain' , component:DomainListComponent},
  {path:'admin/settings/roles' , component:RolesListComponent},
  {path:'admin/settings/slot' , component:SlotListComponent},
  {path:'admin/settings/semester' , component:SemesterListComponent},
  {path:'admin/settings/studyPlan' , component:StudyPlanListComponent},
  {path:'admin/settings/courseSelect', component:CourseSelectListComponent},
  {path:'admin/settings/courseRegistration' , component:CourseRegistrationListComponent},

  // form routes 
  {path:'admin/settings/batch/form' , component:BatchFormComponent},
  {path:'admin/settings/campus/form' , component:CampusFormComponent},
  {path:'admin/settings/city/form' , component:CityFormComponent},
  {path:'admin/settings/course/form' , component:CourseFormComponent},
  {path:'admin/settings/student/form' , component:StudentFormComponent},
  {path:'admin/settings/teacher/form' , component:TeacherFormComponent},
  {path:'admin/settings/venue/form' , component:VenueFormComponent},
  {path:'admin/settings/day/form' , component:DayFormComponent},
  {path:'admin/settings/domain/form' , component:DomainFormComponent},
  {path:'admin/settings/roles/form' , component:RolesFormComponent},
  {path:'admin/settings/slot/form' , component:SlotFormComponent},
  {path:'admin/settings/semester/form' , component:SemesterFormComponent},
  {path:'admin/settings/studyPlan/form' , component:StudyPlanFormComponent},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
