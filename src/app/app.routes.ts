import { Routes } from "@angular/router";

export const routes: Routes = [

  {
    path: "dashboard",
    loadComponent: () =>
      import("./features/student-dashboard/student-dashboard.component")
        .then(m => m.StudentDashboardComponent),
  },
  {
    path: 'enrollments',
    loadComponent: () =>
      import('./features/enrollment-list/enrollment-list.component')
        .then(m => m.EnrollmentListComponent)
  },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./features/dashboard-summary/dashboard-summary.component')
        .then(m => m.DashboardSummaryComponent)
  },

  {
  path: 'dashboard',
  loadComponent: () =>
    import('./features/instructor-dashboard/instructor-dashboard.components')
      .then(m => m.InstructorDashboardComponent)
},
  {
    path: "courses/:id",
    loadComponent: () =>
      import("./features/course-detail/course-detail.component")
        .then(m => m.CourseDetailComponent),
  },

  {
    path: "enroll",
    loadComponent: () =>
      import("./features/enrollment-form/enrollment-form.component")
        .then(m => m.EnrollmentFormComponent),
  },

  {
    path: "",
    redirectTo: "dashboard",
    pathMatch: "full",
  },
  {
  path: 'grade-submission',
  loadComponent: () =>
    import('./features/grade-submission/grade-submission.component')
      .then(m => m.GradeSubmissionComponent)
},

];