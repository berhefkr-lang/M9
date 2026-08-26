import { Component, inject, OnInit } from '@angular/core';
import { EnrollmentStore } from '../../store/enrollment.store';
import { AnalyticsChartComponent } from '../../ui/analytics-chart/analytics-chart.components';

@Component({
  selector: 'tms-instructor-dashboard',
  standalone: true,
  imports: [AnalyticsChartComponent],
  templateUrl: './instructor-dashboard.components.html',
  styleUrl: './instructor-dashboard.components.scss'
})
export class InstructorDashboardComponent implements OnInit {

  store = inject(EnrollmentStore);

  ngOnInit() {
    this.store.loadEnrollments();
  }
}