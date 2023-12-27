import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SemesterDynamicTableComponent } from './semester-dynamic-table.component';

describe('SemesterDynamicTableComponent', () => {
  let component: SemesterDynamicTableComponent;
  let fixture: ComponentFixture<SemesterDynamicTableComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SemesterDynamicTableComponent]
    });
    fixture = TestBed.createComponent(SemesterDynamicTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
