import { Routes } from "@angular/router";

export const routes: Routes = [
<<<<<<< Updated upstream
=======

  

  {
    path: 'dashboard',
    loadComponent: () =>
      import('./features/instructor-dashboard/instructor-dashboard.component')
        .then(m => m.InstructorDashboardComponent)
  },



  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },


>>>>>>> Stashed changes
  {
    path: "dashboard",
    loadComponent: () =>
      import("./features/student-dashboard/student-dashboard.component").then(
        (m) => m.StudentDashboardComponent
      ),
  },
<<<<<<< Updated upstream
  { path: "", redirectTo: "dashboard", pathMatch: "full" },
=======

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
    path: "enrollment",
    loadComponent: () =>
      import("./features/enrollment-list/enrollment-list.component")
        .then(m => m.EnrollmentListComponent),
  },

  

>>>>>>> Stashed changes
];