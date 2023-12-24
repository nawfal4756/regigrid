import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CourseSelectionDialogueBoxComponent } from './course-selection-dialogue-box.component';

describe('CourseSelectionDialogueBoxComponent', () => {
  let component: CourseSelectionDialogueBoxComponent;
  let fixture: ComponentFixture<CourseSelectionDialogueBoxComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CourseSelectionDialogueBoxComponent]
    });
    fixture = TestBed.createComponent(CourseSelectionDialogueBoxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
