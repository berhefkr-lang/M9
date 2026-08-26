import { Component, inject } from '@angular/core';
import { EnrollmentStore } from '../../store/enrollment.store';

@Component({
  selector: 'tms-dashboard-summary',
  standalone: true,
  templateUrl: './dashboard-summary.component.html'
})
export class DashboardSummaryComponent {

  store = inject(EnrollmentStore);

}