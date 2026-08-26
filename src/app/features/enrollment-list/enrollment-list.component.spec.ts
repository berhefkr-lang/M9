import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EnrollmentListComponents } from './enrollment-list.components';

describe('EnrollmentListComponents', () => {
  let component: EnrollmentListComponents;
  let fixture: ComponentFixture<EnrollmentListComponents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EnrollmentListComponents],
    }).compileComponents();

    fixture = TestBed.createComponent(EnrollmentListComponents);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
