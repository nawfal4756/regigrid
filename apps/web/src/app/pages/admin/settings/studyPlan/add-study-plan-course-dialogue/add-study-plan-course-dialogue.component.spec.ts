import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddStudyPlanCourseDialogueComponent } from './add-study-plan-course-dialogue.component';

describe('AddStudyPlanCourseDialogueComponent', () => {
  let component: AddStudyPlanCourseDialogueComponent;
  let fixture: ComponentFixture<AddStudyPlanCourseDialogueComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AddStudyPlanCourseDialogueComponent]
    });
    fixture = TestBed.createComponent(AddStudyPlanCourseDialogueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
