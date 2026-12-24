import { Component } from '@angular/core';
import {
  DashboardNavGroup,
  DashboardShellComponent,
} from '../../../shared/components/dashboard-shell/dashboard-shell.component';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [DashboardShellComponent],
  template: `
    <app-dashboard-shell
      roleLabel="Admin"
      roleKey="admin"
      panelTitle="Platform Admin"
      userName="Admin Console"
      userSubtitle="Permission-Based"
      [notificationCount]="8"
      [navGroups]="navGroups"
    ></app-dashboard-shell>
  `,
})
export class AdminLayoutComponent {
  readonly navGroups: DashboardNavGroup[] = [
    {
      title: 'Operations',
      items: [
        { label: 'Dashboard', route: '/admin/dashboard', icon: 'dashboard', exact: true },
        { label: 'Users', route: '/admin/users', icon: 'users' },
        { label: 'Communities', route: '/admin/communities', icon: 'compass', badge: 4 },
        { label: 'Categories & Interests', route: '/admin/categories-interest', icon: 'tag' },
        { label: 'Announcements', route: '/admin/announcement', icon: 'megaphone' },
      ],
    },
    {
      title: 'Trust & Safety',
      items: [
        { label: 'Reports', route: '/admin/reports', icon: 'flag', badge: 6 },
        { label: 'Escalations', route: '/admin/escalations', icon: 'shield' },
        { label: 'Data Requests', route: '/admin/data-request', icon: 'inbox' },
        { label: 'Audit Logs', route: '/admin/audit-logs', icon: 'file' },
      ],
    },
    {
      title: 'Configuration',
      items: [
        { label: 'Roles & Permissions', route: '/admin/role-permissions', icon: 'lock' },
        { label: 'Integrations', route: '/admin/integrations', icon: 'plug' },
        { label: 'Platform Settings', route: '/admin/platform-settings', icon: 'sliders' },
      ],
    },
  ];
}
