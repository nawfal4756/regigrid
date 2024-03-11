import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-timetable-dialogue',
  templateUrl: './timetable-dialogue.component.html',
  styleUrls: ['./timetable-dialogue.component.scss']
})
export class TimetableDialogueComponent {
  constructor(@Inject(MAT_DIALOG_DATA) public data: any) {}
}
