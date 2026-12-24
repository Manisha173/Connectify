import { Routes } from '@angular/router';

export const COMMUNITY_MANAGER_ROUTES: Routes = [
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
    path: 'analytics',
    loadComponent: () =>
      import('./analytics/analytics.component').then(
        (m) => m.AnalyticsComponent,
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
    path: 'community-settings',
    loadComponent: () =>
      import('./community-settings/community-settings.component').then(
        (m) => m.CommunitySettingsComponent,
      ),
  },
  {
    path: 'invitations',
    loadComponent: () =>
      import('./invitations/invitations.component').then(
        (m) => m.InvitationsComponent,
      ),
  },
  {
    path: 'members',
    loadComponent: () =>
      import('./members/members.component').then((m) => m.MembersComponent),
  },
  {
    path: 'membership-requests',
    loadComponent: () =>
      import('./membership-requests/membership-requests.component').then(
        (m) => m.MembershipRequestsComponent,
      ),
  },
  {
    path: 'moderation',
    children: [
      {
        path: '',
        redirectTo: 'queue',
        pathMatch: 'full',
      },
      {
        path: 'queue',
        loadComponent: () =>
          import('./moderation/moderation-queue/moderation-queue.component').then(
            (m) => m.ModerationQueueComponent,
          ),
      },
      {
        path: 'appeals',
        loadComponent: () =>
          import('./moderation/appeals/appeals.component').then(
            (m) => m.AppealsComponent,
          ),
      },
      {
        path: 'restrictions',
        loadComponent: () =>
          import('./moderation/member-restrictions/member-restrictions.component').then(
            (m) => m.MemberRestrictionsComponent,
          ),
      },
      {
        path: 'history',
        loadComponent: () =>
          import('./moderation/moderation-history/moderation-history.component').then(
            (m) => m.ModerationHistoryComponent,
          ),
      },
      {
        path: 'report-details',
        loadComponent: () =>
          import('./moderation/report-details/report-details.component').then(
            (m) => m.ReportDetailsComponent,
          ),
      },
      {
        path: '**',
        loadComponent: () =>
          import('../../shared/components/not-found/not-found.component').then(
            (m) => m.NotFoundComponent,
          ),
      },
    ],
  },
  {
    path: 'moderators',
    loadComponent: () =>
      import('./moderators/moderators.component').then(
        (m) => m.ModeratorsComponent,
      ),
  },
  {
    path: 'my-managed-communities',
    loadComponent: () =>
      import('./my-managed-communities/my-managed-communities.component').then(
        (m) => m.MyManagedCommunitiesComponent,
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
