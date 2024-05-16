import { Component } from '@angular/core';
import { AdminService } from 'src/app/core/services/api/admin.service';
import { SettingsKey } from 'src/app/core/types/Settings.type';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.scss'],
})
export class SettingsComponent {
  courseRegistrationOpen: boolean = false;
  courseRegistrationListShow: boolean = false;
  timetableGenerationOpen: boolean = false;

  constructor(private _adminService: AdminService) {}

  ngOnInit() {
    this.getCourseRegistrationStatus();
  }

  async getCourseRegistrationStatus() {
    const res = await this._adminService.getCourseRegistrationStatus();
    this.courseRegistrationOpen = res[SettingsKey.CourseRegistration];
    this.courseRegistrationListShow = res[SettingsKey.CourseRegistrationList];
  }

  async getTimetableGenerationStatus() {
    const res = await this._adminService.getTimetableGenerationStatus();
    this.timetableGenerationOpen = res.value;
  }

  async onCourseRegistrationChange(event: boolean) {
    try {
      await this._adminService.updateCourseRegistrationStatus(event);
    } catch (error) {
      console.error(error);
      this.courseRegistrationOpen = !event;
    }
  }

  async onCourseRegistrationListChange(event: boolean) {
    try {
      await this._adminService.updateCourseRegistrationListStatus(event);
    } catch (error) {
      console.error(error);
      this.courseRegistrationListShow = !event;
    }
  }

  async onTimetableGenerationChange(event: boolean) {
    try {
      await this._adminService.updateTimetableGenerationStatus(event);
    } catch (error) {
      console.error(error);
      this.timetableGenerationOpen = !event;
    }
  }
}
