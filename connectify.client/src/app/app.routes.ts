import { Routes } from '@angular/router';

export const routes: Routes = [
  //Public Panel
  {
    path: '',
    loadComponent: () =>
      import('./layouts/public-layout/public-layout.component').then(
        (m) => m.PublicLayoutComponent,
      ),
    children: [
      {
        path: '',
        loadChildren: () =>
          import('./features/public/public.routes').then(
            (m) => m.PUBLIC_ROUTES,
          ),
      },
    ],
  },
  //Auth Panel
  {
    path: 'auth',
    loadComponent: () =>
      import('./layouts/auth-layout/auth-layout/auth-layout.component').then(
        (m) => m.AuthLayoutComponent,
      ),
    children: [
      {
        path: '',
        loadChildren: () =>
          import('./features/auth/auth.routes').then((m) => m.AUTH_ROUTES),
      },
    ],
  },
  //OnBoarding Panel
  // Onboarding Panel
  {
    path: 'onboarding',
    loadChildren: () =>
      import('./features/onboarding/onboarding.routes').then(
        (m) => m.ONBOARDING_ROUTES,
      ),
  },
  //MEMBER PANEL
  {
    path: 'member',
    loadComponent: () =>
      import('./layouts/member-layout/member-layout/member-layout.component').then(
        (m) => m.MemberLayoutComponent,
      ),
    children: [
      {
        path: '',
        loadChildren: () =>
          import('./features/member/member.routes').then(
            (m) => m.MEMBER_ROUTES,
          ),
      },
    ],
  },

  //COMMUNITY MANAGER PANEL
  {
    path: 'community-manager',
    loadComponent: () =>
      import('./layouts/community-manager-layout/community-manager-layout/community-manager-layout.component').then(
        (m) => m.CommunityManagerLayoutComponent,
      ),
    children: [
      {
        path: '',
        loadChildren: () =>
          import('./features/community-manager/community-manager.routes').then(
            (m) => m.COMMUNITY_MANAGER_ROUTES,
          ),
      },
    ],
  },
  {
    path: 'admin',
    loadComponent: () =>
      import('./layouts/admin-layout/admin-layout/admin-layout.component').then(
        (m) => m.AdminLayoutComponent,
      ),
    children: [
      {
        path: '',
        loadChildren: () =>
          import('./features/admin/admin.routes').then((m) => m.ADMIN_ROUTES),
      },
    ],
  },
  {
    path: '**',
    loadComponent: () =>
      import('./shared/components/not-found/not-found.component').then(
        (m) => m.NotFoundComponent,
      ),
  },
];
