import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EnrollmentFormComponents } from './enrollment-form.components';

describe('EnrollmentFormComponents', () => {
  let component: EnrollmentFormComponents;
  let fixture: ComponentFixture<EnrollmentFormComponents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EnrollmentFormComponents],
    }).compileComponents();

    fixture = TestBed.createComponent(EnrollmentFormComponents);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
