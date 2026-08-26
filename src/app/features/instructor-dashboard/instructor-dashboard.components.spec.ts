import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InstructorDashboardComponents } from './instructor-dashboard.components';

describe('InstructorDashboardComponents', () => {
  let component: InstructorDashboardComponents;
  let fixture: ComponentFixture<InstructorDashboardComponents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InstructorDashboardComponents],
    }).compileComponents();

    fixture = TestBed.createComponent(InstructorDashboardComponents);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
