import { Route, Routes } from '@angular/router';

export const PUBLIC_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'home',
    loadComponent: () =>
      import('./home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'about',
    loadComponent: () =>
      import('./about/about.component').then((m) => m.AboutComponent),
  },
  {
    path: 'community-details',
    loadComponent: () =>
      import('./community-details/community-details.component').then(
        (m) => m.CommunityDetailsComponent,
      ),
  },
  {
    path: 'contact',
    loadComponent: () =>
      import('./contact/contact.component').then((m) => m.ContactComponent),
  },
  {
    path: 'explore',
    loadComponent: () =>
      import('./explore/explore.component').then((m) => m.ExploreComponent),
  },
  {
    path: 'privacy-policy',
    loadComponent: () =>
      import('./privacy-policy/privacy-policy.component').then(
        (m) => m.PrivacyPolicyComponent,
      ),
  },
  {
    path: 'public-communities',
    loadComponent: () =>
      import('./public-communities/public-communities.component').then(
        (m) => m.PublicCommunitiesComponent,
      ),
  },
  {
    path: 'public-post-details',
    loadComponent: () =>
      import('./public-post-details/public-post-details.component').then(
        (m) => m.PublicPostDetailsComponent,
      ),
  },
  {
    path: 'public-profile',
    loadComponent: () =>
      import('./public-profile/public-profile.component').then(
        (m) => m.PublicProfileComponent,
      ),
  },
  {
    path: 'terms-conditions',
    loadComponent: () =>
      import('./terms-conditions/terms-conditions.component').then(
        (m) => m.TermsConditionsComponent,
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
