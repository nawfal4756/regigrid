import { Component, Input } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { TimetableDialogueComponent } from '../timetable-dialogue/timetable-dialogue.component';
import { MatTableModule } from '@angular/material/table';
import { Day, Slot, Venue } from 'src/app/core/models';
import { AdminService } from 'src/app/core/services/api/admin.service';
import { AdminMappingService } from 'src/app/core/services/mappingService/admin-mapping.service';

@Component({
  selector: 'app-timetable-grid',
  templateUrl: './timetable-grid.component.html',
  styleUrls: ['./timetable-grid.component.scss'],
})
export class TimetableGridComponent {
  @Input() day: Day;
  classrooms: Venue[] = [];
  timeSlots: Slot[] = [];
  displayedColumns: string[] = ['classroom'];
  constructor(
    public dialog: MatDialog,
    private _adminService: AdminService,
    private _adminMapping: AdminMappingService,
  ) {}

  ngOnInit(): void {
    this.getSlots();
    this.getVenues();
  }

  openDialog(classroom: string, timeSlot: Slot): void {
    const dialogRef = this.dialog.open(TimetableDialogueComponent, {
      width: '500px',
      data: { classroom, timeSlot },
    });

    dialogRef.afterClosed().subscribe((result) => {
      console.log('The dialog was closed');
    });
  }

  async getSlots() {
    const res = await this._adminService.getSlotByDayId(this.day.id);
    let temp = [];
    res.forEach((slot) => {
      temp.push(this._adminMapping.mapSlot(slot));
    });

    this.timeSlots = temp;
    console.log(this.timeSlots);
    this.displayedColumns = [
      'classroom',
      ...this.timeSlots.map((slot) => slot.id.toString()),
    ];
  }

  async getVenues() {
    const res = await this._adminService.getVenueByCampusId();
    let temp = [];
    res.forEach((venue) => {
      temp.push(this._adminMapping.mapVenue(venue));
    });

    this.classrooms = temp;
  }
}
