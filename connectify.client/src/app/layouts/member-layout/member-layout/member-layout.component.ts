import { Component } from '@angular/core';
import {
  DashboardNavGroup,
  DashboardShellComponent,
} from '../../../shared/components/dashboard-shell/dashboard-shell.component';

@Component({
  selector: 'app-member-layout',
  standalone: true,
  imports: [DashboardShellComponent],
  template: `
    <app-dashboard-shell
      roleLabel="Member"
      roleKey="member"
      panelTitle="Member Workspace"
      userName="Manisha Sharma"
      userSubtitle="@manisha"
      [notificationCount]="4"
      [navGroups]="navGroups"
    ></app-dashboard-shell>
  `,
})
export class MemberLayoutComponent {
  readonly navGroups: DashboardNavGroup[] = [
    {
      title: 'Workspace',
      items: [
        { label: 'Dashboard', route: '/member/dashboard', icon: 'dashboard', exact: true },
        { label: 'Home Feed', route: '/member/feed', icon: 'feed' },
        { label: 'My Communities', route: '/member/communities/my-communities', icon: 'users' },
        { label: 'Ask Question', route: '/member/questions/ask-questions', icon: 'help' },
        { label: 'AI Assistant', route: '/member/ai-assistant', icon: 'sparkles', badge: 'RAG' },
      ],
    },
    {
      title: 'Connect',
      items: [
        { label: 'Chat', route: '/member/chat', icon: 'chat', badge: 3 },
        { label: 'Calls & Live', route: '/member/calls', icon: 'phone' },
        { label: 'Bookmarks', route: '/member/bookmarks', icon: 'bookmark' },
        { label: 'Notifications', route: '/member/notifications', icon: 'bell', badge: 4 },
      ],
    },
    {
      title: 'Account',
      items: [
        { label: 'Profile', route: '/member/profile', icon: 'user' },
        { label: 'Interests', route: '/member/interests', icon: 'tag' },
        { label: 'Settings', route: '/member/settings/account-settings', icon: 'settings' },
      ],
    },
  ];
}
