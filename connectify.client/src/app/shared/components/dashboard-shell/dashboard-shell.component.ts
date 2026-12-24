import { Component, Input, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { BrandLogoComponent } from '../brand-logo/brand-logo.component';
import { UserAvatarComponent } from '../images/user-avatar/user-avatar.component';

export type NavIconName =
  | 'dashboard'
  | 'feed'
  | 'compass'
  | 'users'
  | 'help'
  | 'chat'
  | 'phone'
  | 'sparkles'
  | 'bookmark'
  | 'bell'
  | 'user'
  | 'settings'
  | 'shield'
  | 'chart'
  | 'megaphone'
  | 'inbox'
  | 'flag'
  | 'tag'
  | 'lock'
  | 'file'
  | 'sliders'
  | 'plug';

export interface DashboardNavItem {
  label: string;
  route: string;
  icon: NavIconName;
  badge?: string | number;
  exact?: boolean;
}

export interface DashboardNavGroup {
  title?: string;
  items: DashboardNavItem[];
}

@Component({
  selector: 'app-dashboard-shell',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    BrandLogoComponent,
    UserAvatarComponent,
  ],
  templateUrl: './dashboard-shell.component.html',
  styleUrl: './dashboard-shell.component.css',
})
export class DashboardShellComponent {
  @Input({ required: true }) roleLabel = 'Member';
  @Input({ required: true }) roleKey: 'member' | 'manager' | 'admin' = 'member';
  @Input({ required: true }) panelTitle = 'Dashboard';
  @Input() userName = 'Manisha Sharma';
  @Input() userSubtitle = '@manisha';
  @Input() notificationCount = 3;
  @Input({ required: true }) navGroups: DashboardNavGroup[] = [];

  readonly mobileOpen = signal(false);

  get roleBadgeClass(): string {
    switch (this.roleKey) {
      case 'manager':
        return 'border-[rgba(34,197,94,0.38)] bg-[rgba(34,197,94,0.12)] text-[var(--success)]';
      case 'admin':
        return 'border-[rgba(245,158,11,0.4)] bg-[rgba(245,158,11,0.12)] text-[var(--warning)]';
      default:
        return 'border-[rgba(122,92,255,0.42)] bg-[rgba(122,92,255,0.14)] text-[var(--text-secondary)]';
    }
  }
}
