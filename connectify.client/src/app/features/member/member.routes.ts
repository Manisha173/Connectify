import { Routes } from '@angular/router';

export const MEMBER_ROUTES: Routes = [
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./dashboard/dashboard.component').then(
        (m) => m.DashboardComponent,
      ),
  },
  {
    path: 'ai-assistant',
    loadComponent: () =>
      import('./ai-assistant/ai-assistant.component').then(
        (m) => m.AiAssistantComponent,
      ),
  },
  {
    path: 'bookmarks',
    loadComponent: () =>
      import('./bookmarks/bookmarks.component').then(
        (m) => m.BookmarksComponent,
      ),
  },
  {
    path: 'calls',
    loadComponent: () =>
      import('./calls/calls.component').then((m) => m.CallsComponent),
  },
  {
    path: 'chat',
    loadComponent: () =>
      import('./chat/chat.component').then((m) => m.ChatComponent),
  },
  {
    path: 'comments',
    loadComponent: () =>
      import('./comments/comments.component').then((m) => m.CommentsComponent),
  },
  {},
];
