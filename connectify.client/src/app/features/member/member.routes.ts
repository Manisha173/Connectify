import { Routes } from '@angular/router';

export const MEMBER_ROUTES: Routes = [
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
  {
    path: 'communities',
    children: [
      {
        path: '',
        redirectTo: 'community-details',
        pathMatch: 'full',
      },
      {
        path: 'community-details',
        loadComponent: () =>
          import('./communities/community-details/community-details.component').then(
            (m) => m.CommunityDetailsComponent,
          ),
      },
      {
        path: 'create-community',
        loadComponent: () =>
          import('./communities/create-community/create-community.component').then(
            (m) => m.CreateCommunityComponent,
          ),
      },
      {
        path: 'invitations',
        loadComponent: () =>
          import('./communities/invitations/invitations.component').then(
            (m) => m.InvitationsComponent,
          ),
      },
      {
        path: 'join-requests',
        loadComponent: () =>
          import('./communities/join-requests/join-requests.component').then(
            (m) => m.JoinRequestsComponent,
          ),
      },
      {
        path: 'my-communities',
        loadComponent: () =>
          import('./communities/my-communities/my-communities.component').then(
            (m) => m.MyCommunitiesComponent,
          ),
      },
    ],
  },
  {
    path: 'feed',
    loadComponent: () =>
      import('./feed/feed.component').then((m) => m.FeedComponent),
  },
  {
    path: 'interests',
    loadComponent: () =>
      import('./interests/interests.component').then(
        (m) => m.InterestsComponent,
      ),
  },
  {
    path: 'network',
    children: [
      {
        path: '',
        redirectTo: 'followers',
        pathMatch: 'full',
      },
      {
        path: 'followers',
        loadComponent: () =>
          import('./network/followers/followers.component').then(
            (m) => m.FollowersComponent,
          ),
      },
      {
        path: 'following',
        loadComponent: () =>
          import('./network/following/following.component').then(
            (m) => m.FollowingComponent,
          ),
      },
    ],
  },
  {
    path: 'notifications',
    loadComponent: () =>
      import('./notifications/notifications.component').then(
        (m) => m.NotificationsComponent,
      ),
  },
  {
    path: 'posts',
    children: [
      {
        path: '',
        redirectTo: 'create-post',
        pathMatch: 'full',
      },
      {
        path: 'create-post',
        loadComponent: () =>
          import('./posts/create-post/create-post.component').then(
            (m) => m.CreatePostComponent,
          ),
      },
      {
        path: 'edit-post',
        loadComponent: () =>
          import('./posts/edit-post/edit-post.component').then(
            (m) => m.EditPostComponent,
          ),
      },
      {
        path: 'post-details',
        loadComponent: () =>
          import('./posts/post-details/post-details.component').then(
            (m) => m.PostDetailsComponent,
          ),
      },
    ],
  },
  {
    path: 'profile',
    loadComponent: () =>
      import('./profile/profile.component').then((m) => m.ProfileComponent),
  },
  {
    path: 'questions',
    children: [
      {
        path: '',
        redirectTo: 'ask-questions',
        pathMatch: 'full',
      },
      {
        path: 'ask-questions',
        loadComponent: () =>
          import('./questions/ask-question/ask-question.component').then(
            (m) => m.AskQuestionComponent,
          ),
      },
      {
        path: 'question-details',
        loadComponent: () =>
          import('./questions/question-details/question-details.component').then(
            (m) => m.QuestionDetailsComponent,
          ),
      },
      {
        path: 'submit-answer',
        loadComponent: () =>
          import('./questions/submit-answer/submit-answer.component').then(
            (m) => m.SubmitAnswerComponent,
          ),
      },
    ],
  },
  {
    path: 'reports',
    loadComponent: () =>
      import('./reports/reports.component').then((m) => m.ReportsComponent),
  },
  {
    path: 'settings',
    children: [
      {
        path: '',
        redirectTo: 'account-settings',
        pathMatch: 'full',
      },
      {
        path: 'account-settings',
        loadComponent: () =>
          import('./settings/account-settings/account-settings.component').then(
            (m) => m.AccountSettingsComponent,
          ),
      },
      {
        path: 'blocked-users',
        loadComponent: () =>
          import('./settings/blocked-users/blocked-users.component').then(
            (m) => m.BlockedUsersComponent,
          ),
      },
      {
        path: 'notification-settings',
        loadComponent: () =>
          import('./settings/notification-settings/notification-settings.component').then(
            (m) => m.NotificationSettingsComponent,
          ),
      },
      {
        path: 'privacy-settings',
        loadComponent: () =>
          import('./settings/privacy-settings/privacy-settings.component').then(
            (m) => m.PrivacySettingsComponent,
          ),
      },
      {
        path: 'security-settings',
        loadComponent: () =>
          import('./settings/security-settings/security-settings.component').then(
            (m) => m.SecuritySettingsComponent,
          ),
      },
    ],
  },
  {
    path: '**',
    loadComponent: () =>
      import('../../shared/components/not-found/not-found.component').then(
        (m) => m.NotFoundComponent,
      ),
  },
];
