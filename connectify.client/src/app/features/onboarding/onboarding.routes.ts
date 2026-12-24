import { Routes } from '@angular/router';

export const ONBOARDING_ROUTES: Routes = [
  {
    path: '',
    redirectTo: 'select-interests',
    pathMatch: 'full',
  },
  {
    path: 'complete-profile',
    loadComponent: () =>
      import('./complete-profile/complete-profile.component').then(
        (m) => m.CompleteProfileComponent,
      ),
  },
  {
    path: 'select-interests',
    loadComponent: () =>
      import('./select-interests/select-interests.component').then(
        (m) => m.SelectInterestsComponent,
      ),
  },
  {
    path: '**',
    loadComponent: () =>
      import('../../shared/components/not-found/not-found.component').then(
        (m) => m.NotFoundComponent,
      ),
  },
];
