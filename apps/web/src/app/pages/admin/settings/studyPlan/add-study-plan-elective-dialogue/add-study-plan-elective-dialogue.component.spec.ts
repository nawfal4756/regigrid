import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddStudyPlanElectiveDialogueComponent } from './add-study-plan-elective-dialogue.component';

describe('AddStudyPlanElectiveDialogueComponent', () => {
  let component: AddStudyPlanElectiveDialogueComponent;
  let fixture: ComponentFixture<AddStudyPlanElectiveDialogueComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AddStudyPlanElectiveDialogueComponent]
    });
    fixture = TestBed.createComponent(AddStudyPlanElectiveDialogueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
