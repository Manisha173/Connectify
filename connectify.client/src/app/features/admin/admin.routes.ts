import { Routes } from '@angular/router';

export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full',
  },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./dashboard/dashboard.component').then(
        (m) => m.DashboardComponent,
      ),
  },
  {
    path: 'announcement',
    loadComponent: () =>
      import('./announcements/announcements.component').then(
        (m) => m.AnnouncementsComponent,
      ),
  },
  {
    path: 'audit-logs',
    loadComponent: () =>
      import('./audit-logs/audit-logs.component').then(
        (m) => m.AuditLogsComponent,
      ),
  },
  {
    path: 'categories-interest',
    loadComponent: () =>
      import('./categories-interests/categories-interests.component').then(
        (m) => m.CategoriesInterestsComponent,
      ),
  },
  {
    path: 'communities',
    loadComponent: () =>
      import('./communities/communities.component').then(
        (m) => m.CommunitiesComponent,
      ),
  },
  {
    path: 'data-request',
    loadComponent: () =>
      import('./data-requests/data-requests.component').then(
        (m) => m.DataRequestsComponent,
      ),
  },
  {
    path: 'escalations',
    loadComponent: () =>
      import('./escalations/escalations.component').then(
        (m) => m.EscalationsComponent,
      ),
  },
  {
    path: 'integrations',
    loadComponent: () =>
      import('./integrations/integrations.component').then(
        (m) => m.IntegrationsComponent,
      ),
  },
  {
    path: 'platform-settings',
    loadComponent: () =>
      import('./platform-settings/platform-settings.component').then(
        (m) => m.PlatformSettingsComponent,
      ),
  },
  {
    path: 'reports',
    loadComponent: () =>
      import('./reports/reports.component').then((m) => m.ReportsComponent),
  },
  {
    path: 'role-permissions',
    loadComponent: () =>
      import('./roles-permissions/roles-permissions.component').then(
        (m) => m.RolesPermissionsComponent,
      ),
  },
  {
    path: 'users',
    loadComponent: () =>
      import('./users/users.component').then((m) => m.UsersComponent),
  },
  {
    path: '**',
    loadComponent: () =>
      import('../../shared/components/not-found/not-found.component').then(
        (m) => m.NotFoundComponent,
      ),
  },
];
