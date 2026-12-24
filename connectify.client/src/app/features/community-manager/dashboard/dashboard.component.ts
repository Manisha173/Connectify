import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AnimatedCounterComponent } from '../../../shared/components/animated-counter/animated-counter.component';
import { UserAvatarComponent } from '../../../shared/components/images/user-avatar/user-avatar.component';

interface JoinRequest {
  id: string;
  name: string;
  roleHint: string;
  note: string;
  time: string;
}

interface FlaggedReport {
  id: string;
  title: string;
  reason: string;
  severity: 'High' | 'Medium' | 'Low';
  reporter: string;
}

@Component({
  selector: 'app-community-manager-dashboard',
  standalone: true,
  imports: [RouterLink, AnimatedCounterComponent, UserAvatarComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent {
  readonly managedSpaces = ['.NET Architecture Hub', 'Angular 19 Builders'];
  readonly selectedSpace = signal(this.managedSpaces[0]);
  readonly feedbackToast = signal<string | null>(null);

  readonly joinRequests = signal<JoinRequest[]>([
    {
      id: 'jr1',
      name: 'Kabir Rao',
      roleHint: '.NET Developer · 3y exp',
      note: 'Interested in Clean Architecture code reviews.',
      time: '18m ago',
    },
    {
      id: 'jr2',
      name: 'Ananya Sen',
      roleHint: 'Backend Learner',
      note: 'Working on SignalR & EF Core project.',
      time: '1h ago',
    },
    {
      id: 'jr3',
      name: 'Rohan Joshi',
      roleHint: 'Full-Stack Engineer',
      note: 'Would love to share SQL tuning benchmarks.',
      time: '3h ago',
    },
  ]);

  readonly reports = signal<FlaggedReport[]>([
    {
      id: 'rp1',
      title: 'Spam external promotional link in comment',
      reason: 'Spam',
      severity: 'High',
      reporter: 'Dev Patel',
    },
    {
      id: 'rp2',
      title: 'Off-topic thread posted under Q&A',
      reason: 'Category mismatch',
      severity: 'Low',
      reporter: 'Riya Sharma',
    },
    {
      id: 'rp3',
      title: 'Uncited benchmark claim flagged for review',
      reason: 'Misinformation',
      severity: 'Medium',
      reporter: 'Neha Verma',
    },
  ]);

  readonly quickLinks = [
    { label: 'Members', route: '/community-manager/members', hint: 'Manage roles' },
    { label: 'Moderators', route: '/community-manager/moderators', hint: 'Assign presets' },
    { label: 'Analytics', route: '/community-manager/analytics', hint: 'Engagement trends' },
    { label: 'Settings', route: '/community-manager/community-settings', hint: 'Rules & privacy' },
  ];

  readonly pendingRequestsCount = computed(() => this.joinRequests().length);
  readonly openReportsCount = computed(() => this.reports().length);

  private toastTimer?: ReturnType<typeof setTimeout>;

  private showToast(msg: string): void {
    this.feedbackToast.set(msg);
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.feedbackToast.set(null), 2200);
  }

  handleJoinRequest(id: string, action: 'approve' | 'reject'): void {
    const target = this.joinRequests().find((r) => r.id === id);
    this.joinRequests.update((list) => list.filter((r) => r.id !== id));
    if (target) {
      this.showToast(
        `${target.name} ${action === 'approve' ? 'approved' : 'rejected'} (preview)`,
      );
    }
  }

  handleReport(id: string, action: 'dismiss' | 'warn' | 'remove'): void {
    this.reports.update((list) => list.filter((r) => r.id !== id));
    this.showToast(`Report ${action === 'dismiss' ? 'dismissed' : action === 'warn' ? 'warned' : 'removed'} (preview)`);
  }

  severityClass(severity: FlaggedReport['severity']): string {
    if (severity === 'High') {
      return 'border-[rgba(239,68,68,0.4)] bg-[rgba(239,68,68,0.12)] text-[var(--danger)]';
    }
    if (severity === 'Medium') {
      return 'border-[rgba(245,158,11,0.4)] bg-[rgba(245,158,11,0.12)] text-[var(--warning)]';
    }
    return 'border-[rgba(34,197,94,0.35)] bg-[rgba(34,197,94,0.1)] text-[var(--success)]';
  }
}
