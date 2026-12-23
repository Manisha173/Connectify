import { Component, computed, signal } from '@angular/core';

interface RoleConfig {
  id: 'guest' | 'member' | 'manager' | 'admin';
  label: string;
  scope: string;
  note: string;
  levels: { name: string; percent: number }[];
}

@Component({
  selector: 'app-role-access-preview',
  standalone: true,
  template: `
    <div
      class="rounded-[var(--radius-xl)] border border-[rgba(217,201,255,0.16)] bg-gradient-to-br from-[rgba(34,34,59,0.38)] via-black/90 to-[rgba(122,92,255,0.08)] p-5 shadow-[0_14px_40px_rgba(122,92,255,0.12)] sm:p-7"
    >
      <div class="grid items-center gap-7 lg:grid-cols-12">
        <!-- Left Role Selector Pills -->
        <div class="lg:col-span-5">
          <div class="flex flex-wrap gap-2">
            @for (role of roles; track role.id) {
              <button
                type="button"
                (click)="activeRoleId.set(role.id)"
                class="rounded-full px-4 py-2 text-xs font-semibold transition-all duration-300"
                [class]="
                  activeRoleId() === role.id
                    ? 'bg-[var(--primary)] text-white shadow-[0_0_20px_rgba(122,92,255,0.55)]'
                    : 'border border-[rgba(217,201,255,0.2)] bg-black/60 text-[var(--text-secondary)] hover:border-[var(--primary)]'
                "
              >
                {{ role.label }}
              </button>
            }
          </div>

          @let active = activeRole();
          <div class="mt-5">
            <span
              class="inline-flex rounded-full border border-[rgba(217,201,255,0.22)] bg-[rgba(34,34,59,0.6)] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--text-secondary)]"
            >
              Scope: {{ active.scope }}
            </span>
            <p class="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
              {{ active.note }}
            </p>
          </div>

          <!-- Shimmering Verified Expert Trust Badge -->
          <div
            class="mt-5 inline-flex items-center gap-2 rounded-full border border-[rgba(245,158,11,0.38)] bg-[rgba(245,158,11,0.08)] px-3.5 py-1.5 text-[11px] font-semibold text-[var(--warning)]"
          >
            <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M12 3l2.6 5.3 5.9.8-4.2 4.1 1 5.8L12 16.3 6.7 19l1-5.8-4.2-4.1 5.9-.8L12 3z"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linejoin="round"
              />
            </svg>
            + Verified Expert Trust Badge (Topic-Reviewed)
          </div>
        </div>

        <!-- Right Animated Capability Bars -->
        <div class="space-y-3.5 lg:col-span-7">
          @for (item of active.levels; track item.name) {
            <div>
              <div class="mb-1.5 flex items-center justify-between text-xs">
                <span class="font-medium text-[var(--text-primary)]">
                  {{ item.name }}
                </span>
                <span class="font-mono-code text-[11px] text-[var(--text-secondary)]">
                  {{ item.percent === 0 ? 'Locked' : item.percent === 100 ? 'Full' : 'Scoped' }}
                </span>
              </div>
              <div class="h-2.5 overflow-hidden rounded-full bg-[rgba(217,201,255,0.1)]">
                <div
                  class="h-full rounded-full transition-all duration-700 ease-out"
                  [style.width.%]="item.percent"
                  [style.background]="
                    item.percent === 100
                      ? 'linear-gradient(90deg, var(--primary), var(--text-secondary))'
                      : item.percent > 0
                        ? 'var(--primary)'
                        : 'transparent'
                  "
                  [style.box-shadow]="item.percent > 0 ? '0 0 12px rgba(122,92,255,0.6)' : 'none'"
                ></div>
              </div>
            </div>
          }
        </div>
      </div>
    </div>
  `,
})
export class RoleAccessPreviewComponent {
  readonly activeRoleId = signal<RoleConfig['id']>('member');

  readonly roles: RoleConfig[] = [
    {
      id: 'guest',
      label: 'Guest',
      scope: 'Public Only',
      note: 'Explore public communities, posts, and profiles freely before registering.',
      levels: [
        { name: 'Browse & Search Public', percent: 100 },
        { name: 'Posts, Q&A & Voting', percent: 0 },
        { name: 'Chat, Calls & AI Tools', percent: 0 },
        { name: 'Community Moderation', percent: 0 },
        { name: 'Platform Operations', percent: 0 },
      ],
    },
    {
      id: 'member',
      label: 'Member',
      scope: 'Authenticated',
      note: 'Join communities, ask/answer questions, chat live, use AI, and earn reputation.',
      levels: [
        { name: 'Browse & Search Public', percent: 100 },
        { name: 'Posts, Q&A & Voting', percent: 100 },
        { name: 'Chat, Calls & AI Tools', percent: 100 },
        { name: 'Community Moderation', percent: 0 },
        { name: 'Platform Operations', percent: 0 },
      ],
    },
    {
      id: 'manager',
      label: 'Community Manager',
      scope: 'Community-Scoped',
      note: 'Lead assigned communities: manage rules, join requests, sessions, and reports.',
      levels: [
        { name: 'Browse & Search Public', percent: 100 },
        { name: 'Posts, Q&A & Voting', percent: 100 },
        { name: 'Chat, Calls & AI Tools', percent: 100 },
        { name: 'Community Moderation', percent: 80 },
        { name: 'Platform Operations', percent: 0 },
      ],
    },
    {
      id: 'admin',
      label: 'Admin',
      scope: 'Permission-Based',
      note: 'Oversee platform approvals, categories, analytics, and audit logs by grant.',
      levels: [
        { name: 'Browse & Search Public', percent: 100 },
        { name: 'Posts, Q&A & Voting', percent: 100 },
        { name: 'Chat, Calls & AI Tools', percent: 100 },
        { name: 'Community Moderation', percent: 100 },
        { name: 'Platform Operations', percent: 100 },
      ],
    },
  ];

  readonly activeRole = computed(
    () => this.roles.find((r) => r.id === this.activeRoleId()) ?? this.roles[1],
  );
}
