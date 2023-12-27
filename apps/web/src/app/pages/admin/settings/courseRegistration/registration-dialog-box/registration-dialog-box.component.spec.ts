import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegistrationDialogBoxComponent } from './registration-dialog-box.component';

describe('RegistrationDialogBoxComponent', () => {
  let component: RegistrationDialogBoxComponent;
  let fixture: ComponentFixture<RegistrationDialogBoxComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RegistrationDialogBoxComponent]
    });
    fixture = TestBed.createComponent(RegistrationDialogBoxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
