import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TimetableDialogueComponent } from './timetable-dialogue.component';

describe('TimetableDialogueComponent', () => {
  let component: TimetableDialogueComponent;
  let fixture: ComponentFixture<TimetableDialogueComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TimetableDialogueComponent]
    });
    fixture = TestBed.createComponent(TimetableDialogueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
