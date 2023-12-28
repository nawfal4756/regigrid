import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudyPlanListComponent } from './study-plan-list.component';

describe('StudyPlanListComponent', () => {
  let component: StudyPlanListComponent;
  let fixture: ComponentFixture<StudyPlanListComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [StudyPlanListComponent]
    });
    fixture = TestBed.createComponent(StudyPlanListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
