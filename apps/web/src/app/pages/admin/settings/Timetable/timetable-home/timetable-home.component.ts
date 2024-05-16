import { Component } from '@angular/core';
import { Day } from 'src/app/core/models';
import { AdminService } from 'src/app/core/services/api/admin.service';
import { AdminMappingService } from 'src/app/core/services/mappingService/admin-mapping.service';

@Component({
  selector: 'app-timetable-home',
  templateUrl: './timetable-home.component.html',
  styleUrls: ['./timetable-home.component.scss'],
})
export class TimetableHomeComponent {
  daysList: Day[] = [];

  constructor(
    private _adminService: AdminService,
    private _adminMapping: AdminMappingService,
  ) {}

  ngOnInit(): void {
    this.getDays();
  }

  async getDays() {
    const res = await this._adminService.getdays();
    let temp = [];
    res.forEach((day) => {
      temp.push(this._adminMapping.mapDay(day));
    });

    this.daysList = temp;
  }
}
