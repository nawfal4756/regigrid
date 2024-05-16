import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

//Material Components
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatTableModule } from '@angular/material/table';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatMenuModule } from '@angular/material/menu';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDialogModule } from '@angular/material/dialog';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSliderModule } from '@angular/material/slider';
import { MatRadioModule } from '@angular/material/radio';
import { MatCardModule } from '@angular/material/card';
import { MatStepperModule } from '@angular/material/stepper';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatTabsModule } from '@angular/material/tabs';

// ng components
import { NgxMaterialTimepickerModule } from 'ngx-material-timepicker';

//Components
import { AdminComponent } from './pages/admin/admin.component';
import { ToolbarComponent } from './pages/admin/toolbar/toolbar.component';
import { SideNavComponent } from './pages/shared/side-nav/side-nav.component';
import { ReactiveFormComponent } from './pages/admin/reactive-form/reactive-form.component';
import { ToolbarMenuComponent } from './pages/admin/toolbar-menu/toolbar-menu.component';
import { BatchFormComponent } from './pages/admin/settings/batch/batch-form/batch-form.component';
import { BatchListComponent } from './pages/admin/settings/batch/batch-list/batch-list.component';
import { CampusListComponent } from './pages/admin/settings/campus/campus-list/campus-list.component';
import { LoginComponent } from './pages/login/login.component';
import { CampusFormComponent } from './pages/admin/settings/campus/campus-form/campus-form.component';
import { CityFormComponent } from './pages/admin/settings/city/city-form/city-form.component';
import { CityListComponent } from './pages/admin/settings/city/city-list/city-list.component';
import { CourseListComponent } from './pages/admin/settings/course/course-list/course-list.component';
import { CourseFormComponent } from './pages/admin/settings/course/course-form/course-form.component';
import { DayFormComponent } from './pages/admin/settings/day/day-form/day-form.component';
import { DayListComponent } from './pages/admin/settings/day/day-list/day-list.component';
import { DomainListComponent } from './pages/admin/settings/domain/domain-list/domain-list.component';
import { DomainFormComponent } from './pages/admin/settings/domain/domain-form/domain-form.component';
import { RolesFormComponent } from './pages/admin/settings/roles/roles-form/roles-form.component';
import { RolesListComponent } from './pages/admin/settings/roles/roles-list/roles-list.component';
import { SlotFormComponent } from './pages/admin/settings/slot/slot-form/slot-form.component';
import { SlotListComponent } from './pages/admin/settings/slot/slot-list/slot-list.component';
import { StudentListComponent } from './pages/admin/settings/student/student-list/student-list.component';
import { StudentFormComponent } from './pages/admin/settings/student/student-form/student-form.component';
import { TeacherFormComponent } from './pages/admin/settings/teacher/teacher-form/teacher-form.component';
import { TeacherListComponent } from './pages/admin/settings/teacher/teacher-list/teacher-list.component';
import { VenueFormComponent } from './pages/admin/settings/venue/venue-form/venue-form.component';
import { VenueListComponent } from './pages/admin/settings/venue/venue-list/venue-list.component';
import { StudyPlanFormComponent } from './pages/admin/settings/studyPlan/study-plan-form/study-plan-form.component';
import { StudyPlanListComponent } from './pages/admin/settings/studyPlan/study-plan-list/study-plan-list.component';
import { CourseSelectListComponent } from './pages/admin/settings/courseSelection/course-select-list/course-select-list.component';
//Services
import { EnvServiceProvider } from './core/services/env/env.service.provider';

// nebula
import {
  NbThemeModule,
  NbLayoutModule,
  NbCardModule,
  NbInputModule,
  NbTimepickerModule,
  NbToastrModule,
  NbIconModule,
  NbSidebarModule,
  NbToggleModule,
} from '@nebular/theme';

import { SemesterDynamicTableComponent } from './pages/admin/settings/studyPlan/semester-dynamic-table/semester-dynamic-table.component';
import { AddStudyPlanCourseDialogueComponent } from './pages/admin/settings/studyPlan/add-study-plan-course-dialogue/add-study-plan-course-dialogue.component';
import { CourseSelectionDialogueBoxComponent } from './pages/admin/settings/courseSelection/course-selection-dialogue-box/course-selection-dialogue-box.component';
import { SemesterListComponent } from './pages/admin/settings/semester/semester-list/semester-list.component';
import { SemesterFormComponent } from './pages/admin/settings/semester/semester-form/semester-form.component';
import { CourseRegistrationListComponent } from './pages/course_registration/course-registration-list/course-registration-list.component';
import { RegistrationDialogBoxComponent } from './pages/course_registration/registration-dialog-box/registration-dialog-box.component';
import { ApiInterceptor } from './core/interceptors/api.interceptor';
import { AddStudyPlanElectiveDialogueComponent } from './pages/admin/settings/studyPlan/add-study-plan-elective-dialogue/add-study-plan-elective-dialogue.component';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { NbEvaIconsModule } from '@nebular/eva-icons';
import { HomeComponent } from './pages/home/home.component';
import { SettingsComponent } from './pages/admin/settings/settings/settings.component';
import { ExchangeDialogBoxComponent } from './pages/course_registration/exchange-dialog-box/exchange-dialog-box.component';
import { CopyDialogBoxComponent } from './pages/shared/copy-dialog-box/copy-dialog-box.component';
import { TimetableGridComponent } from './pages/admin/settings/Timetable/timetable-grid/timetable-grid.component';
import { TimetableDialogueComponent } from './pages/admin/settings/Timetable/timetable-dialogue/timetable-dialogue.component';
import { SectionListComponent } from './pages/admin/settings/section/section-list/section-list.component';
import { SectionFormComponent } from './pages/admin/settings/section/section-form/section-form.component';
import { TimetableHomeComponent } from './pages/admin/settings/Timetable/timetable-home/timetable-home.component';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    AdminComponent,
    ToolbarComponent,
    SideNavComponent,
    ReactiveFormComponent,
    ToolbarMenuComponent,
    BatchFormComponent,
    BatchListComponent,
    CampusListComponent,
    CampusFormComponent,
    CityFormComponent,
    CityListComponent,
    CourseListComponent,
    CourseFormComponent,
    DayFormComponent,
    DayListComponent,
    DomainListComponent,
    DomainFormComponent,
    RolesFormComponent,
    RolesListComponent,
    SlotFormComponent,
    SlotListComponent,
    StudentListComponent,
    StudentFormComponent,
    TeacherFormComponent,
    TeacherListComponent,
    VenueFormComponent,
    VenueListComponent,
    StudyPlanFormComponent,
    StudyPlanListComponent,
    SemesterDynamicTableComponent,
    AddStudyPlanCourseDialogueComponent,
    CourseSelectionDialogueBoxComponent,
    CourseSelectListComponent,
    SemesterListComponent,
    SemesterFormComponent,
    CourseRegistrationListComponent,
    RegistrationDialogBoxComponent,
    AddStudyPlanElectiveDialogueComponent,
    HomeComponent,
    SettingsComponent,
    ExchangeDialogBoxComponent,
    CopyDialogBoxComponent,
    TimetableGridComponent,
    TimetableDialogueComponent,
    SectionListComponent,
    SectionFormComponent,
    TimetableHomeComponent,
  ],

  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    RouterModule,
    HttpClientModule,
    NgbModule,
    FormsModule,
    ReactiveFormsModule,

    //Material Components
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatCheckboxModule,
    MatTableModule,
    MatMenuModule,
    MatSelectModule,
    MatInputModule,
    MatFormFieldModule,
    MatSlideToggleModule,
    MatSidenavModule,
    MatListModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatDialogModule,
    MatAutocompleteModule,
    MatProgressSpinnerModule,
    MatAutocompleteModule,
    MatSliderModule,
    MatCardModule,
    MatRadioModule,
    MatSnackBarModule,
    MatButtonToggleModule,
    MatStepperModule,
    MatTabsModule,

    // nebular
    NbThemeModule.forRoot(),
    NbTimepickerModule,
    NbCardModule,
    NbLayoutModule,
    NbInputModule,
    NbToastrModule.forRoot(),
    NbEvaIconsModule,
    NbIconModule,
    NbSidebarModule.forRoot(),
    NbToggleModule,

    // ng
    NgxMaterialTimepickerModule,
  ],
  providers: [
    EnvServiceProvider,
    { provide: HTTP_INTERCEPTORS, useClass: ApiInterceptor, multi: true },
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
