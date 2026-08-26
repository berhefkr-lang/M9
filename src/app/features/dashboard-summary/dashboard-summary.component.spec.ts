import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardSummaryComponents } from './dashboard-summary.components';

describe('DashboardSummaryComponents', () => {
  let component: DashboardSummaryComponents;
  let fixture: ComponentFixture<DashboardSummaryComponents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardSummaryComponents],
    }).compileComponents();

    fixture = TestBed.createComponent(DashboardSummaryComponents);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
