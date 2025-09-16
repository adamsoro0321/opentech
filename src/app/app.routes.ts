import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home/home').then((m) => m.HomeComponent) },
  {
    path: 'about',
    loadComponent: () => import('./pages/about/about').then((m) => m.AboutComponent),
  },
  {
    path: 'contact',
    loadComponent: () => import('./pages/contact/contact').then((m) => m.ContactComponent),
  },

  // Départements existants
  {
    path: 'departments/data-ai',
    loadComponent: () =>
      import('./pages/departments/data-ai/data-ai').then((m) => m.DataAiComponent),
  },
  {
    path: 'departments/cybersecurity',
    loadComponent: () =>
      import('./pages/departments/cybersecurity/cybersecurity').then(
        (m) => m.CybersecurityComponent
      ),
  },
  {
    path: 'departments/robotics',
    loadComponent: () =>
      import('./pages/departments/robotics/robotics').then((m) => m.RoboticsComponent),
  },

  // Redirect routes for now
  { path: 'departments/**', redirectTo: '' },
  { path: 'programs/**', redirectTo: '' },
  { path: 'login', redirectTo: '' },
  { path: 'register', redirectTo: '' },
  { path: 'admin', redirectTo: '' },

  { path: '**', redirectTo: '' },
];
