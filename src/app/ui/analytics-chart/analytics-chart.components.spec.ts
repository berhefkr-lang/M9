import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnalyticsChartComponents } from './analytics-chart.components';

describe('AnalyticsChartComponents', () => {
  let component: AnalyticsChartComponents;
  let fixture: ComponentFixture<AnalyticsChartComponents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnalyticsChartComponents],
    }).compileComponents();

    fixture = TestBed.createComponent(AnalyticsChartComponents);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
