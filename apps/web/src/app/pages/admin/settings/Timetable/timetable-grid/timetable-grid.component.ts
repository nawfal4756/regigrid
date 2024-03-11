import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { TimetableDialogueComponent } from '../timetable-dialogue/timetable-dialogue.component';
import { MatTableModule } from '@angular/material/table';

@Component({
  selector: 'app-timetable-grid',
  templateUrl: './timetable-grid.component.html',
  styleUrls: ['./timetable-grid.component.scss']
})
export class TimetableGridComponent {
  classrooms = ['E1', 'E2', 'Lab1', 'R1', 'R2', 'R3', 'R4', 'R5', 'R6'];
  timeSlots = ['8:00-9:00', '9:00-10:00', '10:00-11:00', '11:00-12:00', '12:00-1:00', '1:00-2:00', '2:00-3:00', '3:00-4:00', '4:00-5:00'];
  classroomColumn: string;

  constructor(public dialog: MatDialog) { }

  openDialog(classroom: string, timeSlot: string): void {
    const dialogRef = this.dialog.open(TimetableDialogueComponent, {
      width: '500px',
      data: { classroom, timeSlot }
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed');
    });
  }
}
