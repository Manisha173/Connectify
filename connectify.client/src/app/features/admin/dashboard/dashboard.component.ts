import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AnimatedCounterComponent } from '../../../shared/components/animated-counter/animated-counter.component';

interface PendingCommunity {
  id: string;
  name: string;
  category: string;
  owner: string;
  visibility: 'Public' | 'Private';
}

interface AuditEntry {
  actor: string;
  action: string;
  resource: string;
  outcome: 'Success' | 'Flagged';
  time: string;
}

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [RouterLink, AnimatedCounterComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent {
  readonly toast = signal<string | null>(null);

  readonly pendingCommunities = signal<PendingCommunity[]>([
    { id: 'c1', name: 'Rust & WebAssembly Hub', category: 'Systems', owner: 'Karan Mehta', visibility: 'Public' },
    { id: 'c2', name: 'Azure Cloud Architects', category: 'Cloud & DevOps', owner: 'Pooja Iyer', visibility: 'Private' },
    { id: 'c3', name: 'System Design Cohort', category: 'Architecture', owner: 'Dev Patel', visibility: 'Public' },
  ]);

  readonly auditLogs = signal<AuditEntry[]>([
    { actor: 'admin.root', action: 'RoleUpdated', resource: 'User #418', outcome: 'Success', time: '12m ago' },
    { actor: 'mod.riya', action: 'ReportEscalated', resource: 'Post #921', outcome: 'Flagged', time: '44m ago' },
    { actor: 'admin.ops', action: 'CategoryAdded', resource: 'AI & RAG', outcome: 'Success', time: '2h ago' },
    { actor: 'admin.sec', action: 'PolicyUpdated', resource: 'UploadRules', outcome: 'Success', time: '5h ago' },
  ]);

  readonly quickAdminLinks = [
    { label: 'Users', route: '/admin/users', hint: 'Account status & roles' },
    { label: 'Categories', route: '/admin/categories-interest', hint: 'Taxonomy & interests' },
    { label: 'Roles & Perms', route: '/admin/role-permissions', hint: 'Elevated grants' },
    { label: 'Settings', route: '/admin/platform-settings', hint: 'Global config' },
  ];

  readonly pendingCount = computed(() => this.pendingCommunities().length);

  private toastTimer?: ReturnType<typeof setTimeout>;

  reviewCommunity(id: string, decision: 'approve' | 'hold'): void {
    const item = this.pendingCommunities().find((c) => c.id === id);
    this.pendingCommunities.update((list) => list.filter((c) => c.id !== id));
    if (item) {
      this.toast.set(`${item.name} marked ${decision === 'approve' ? 'Active' : 'On Hold'} (preview)`);
      if (this.toastTimer) clearTimeout(this.toastTimer);
      this.toastTimer = setTimeout(() => this.toast.set(null), 2200);
    }
  }
}
