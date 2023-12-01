import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampusListComponent } from './campus-list.component';

describe('CampusListComponent', () => {
  let component: CampusListComponent;
  let fixture: ComponentFixture<CampusListComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CampusListComponent]
    });
    fixture = TestBed.createComponent(CampusListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
