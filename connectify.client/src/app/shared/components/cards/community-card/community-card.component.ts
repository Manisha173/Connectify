import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

export type CommunityPrivacy = 'Public' | 'Restricted' | 'Private';

export interface CommunityPreview {
  name: string;
  slug: string;
  category: string;
  description: string;
  privacy: CommunityPrivacy;
  tags: string[];
  members: string;
  weeklyPosts: string;
  accent: string;
  initials: string;
}

@Component({
  selector: 'app-community-card',
  standalone: true,
  imports: [RouterLink],
  template: `
    <article class="surface-card group flex h-full flex-col p-4">
      <div class="flex items-start justify-between gap-2.5">
        <div class="flex items-center gap-3 min-w-0">
          <div
            class="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-[rgba(217,201,255,0.22)] text-xs font-bold text-[var(--text-primary)]"
            [style.background]="community.accent"
          >
            {{ community.initials }}
          </div>
          <div class="min-w-0">
            <h3
              class="truncate text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--text-secondary)] transition-colors"
            >
              {{ community.name }}
            </h3>
            <p class="truncate text-[11px] text-[var(--text-muted)]">
              {{ community.category }}
            </p>
          </div>
        </div>

        <span
          class="shrink-0 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold"
          [class]="privacyClasses"
        >
          <span class="h-1.5 w-1.5 rounded-full" [class]="privacyDotClass"></span>
          {{ community.privacy }}
        </span>
      </div>

      <p class="mt-3 text-[13px] leading-relaxed text-[var(--text-muted)] line-clamp-2">
        {{ community.description }}
      </p>

      <div class="mt-3 flex flex-wrap gap-1.5">
        @for (tag of community.tags; track tag) {
          <span
            class="rounded-[var(--radius-sm)] border border-[rgba(217,201,255,0.12)] bg-[rgba(34,34,59,0.5)] px-2 py-0.5 text-[10px] font-medium text-[var(--text-secondary)]"
          >
            #{{ tag }}
          </span>
        }
      </div>

      <div
        class="mt-auto pt-3.5 flex items-center justify-between border-t border-[rgba(217,201,255,0.1)] text-[11px]"
      >
        <div class="flex items-center gap-3 text-[var(--text-muted)]">
          <span>
            <strong class="font-semibold text-[var(--text-primary)]">{{ community.members }}</strong>
            members
          </span>
          <span>{{ community.weeklyPosts }}</span>
        </div>

        <a
          routerLink="/auth/register"
          class="inline-flex items-center gap-1 font-semibold text-[var(--primary)] hover:text-[var(--text-secondary)] transition-colors"
        >
          {{ community.privacy === 'Private' ? 'Request' : 'Preview' }}
          <svg class="h-3 w-3" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </a>
      </div>
    </article>
  `,
})
export class CommunityCardComponent {
  @Input({ required: true }) community!: CommunityPreview;

  get privacyClasses(): string {
    switch (this.community.privacy) {
      case 'Public':
        return 'bg-[rgba(34,197,94,0.12)] text-[var(--success)] border border-[rgba(34,197,94,0.28)]';
      case 'Restricted':
        return 'bg-[rgba(245,158,11,0.12)] text-[var(--warning)] border border-[rgba(245,158,11,0.28)]';
      default:
        return 'bg-[rgba(122,92,255,0.14)] text-[var(--text-secondary)] border border-[rgba(122,92,255,0.35)]';
    }
  }

  get privacyDotClass(): string {
    switch (this.community.privacy) {
      case 'Public':
        return 'bg-[var(--success)]';
      case 'Restricted':
        return 'bg-[var(--warning)]';
      default:
        return 'bg-[var(--primary)]';
    }
  }
}
