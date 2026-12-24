import { Component } from '@angular/core';
import {
  DashboardNavGroup,
  DashboardShellComponent,
} from '../../../shared/components/dashboard-shell/dashboard-shell.component';

@Component({
  selector: 'app-community-manager-layout',
  standalone: true,
  imports: [DashboardShellComponent],
  template: `
    <app-dashboard-shell
      roleLabel="Manager"
      roleKey="manager"
      panelTitle="Community Manager"
      userName="Manisha Sharma"
      userSubtitle="Community Owner"
      [notificationCount]="6"
      [navGroups]="navGroups"
    ></app-dashboard-shell>
  `,
})
export class CommunityManagerLayoutComponent {
  readonly navGroups: DashboardNavGroup[] = [
    {
      title: 'Management',
      items: [
        { label: 'Dashboard', route: '/community-manager/dashboard', icon: 'dashboard', exact: true },
        { label: 'Managed Spaces', route: '/community-manager/my-managed-communities', icon: 'users' },
        { label: 'Join Requests', route: '/community-manager/membership-requests', icon: 'inbox', badge: 5 },
        { label: 'Members', route: '/community-manager/members', icon: 'user' },
        { label: 'Moderators', route: '/community-manager/moderators', icon: 'shield' },
      ],
    },
    {
      title: 'Moderation',
      items: [
        { label: 'Report Queue', route: '/community-manager/moderation/queue', icon: 'flag', badge: 3 },
        { label: 'Restrictions', route: '/community-manager/moderation/restrictions', icon: 'lock' },
        { label: 'Appeals', route: '/community-manager/moderation/appeals', icon: 'help' },
        { label: 'History', route: '/community-manager/moderation/history', icon: 'file' },
      ],
    },
    {
      title: 'Community',
      items: [
        { label: 'Announcements', route: '/community-manager/announcement', icon: 'megaphone' },
        { label: 'Analytics', route: '/community-manager/analytics', icon: 'chart' },
        { label: 'Settings', route: '/community-manager/community-settings', icon: 'settings' },
      ],
    },
  ];
}
