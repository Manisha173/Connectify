import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-feature-card',
  standalone: true,
  template: `
    <article
      class="surface-card group relative flex h-full flex-col p-5 overflow-hidden"
    >
      <div
        class="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[rgba(122,92,255,0.1)] blur-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        aria-hidden="true"
      ></div>

      <div class="flex items-start justify-between gap-3">
        <div
          class="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-[rgba(217,201,255,0.2)] bg-[rgba(122,92,255,0.14)] text-[var(--text-secondary)] transition-colors duration-300 group-hover:border-[var(--primary)] group-hover:bg-[rgba(122,92,255,0.24)] group-hover:text-[var(--text-primary)]"
        >
          <ng-content select="[icon]"></ng-content>
        </div>

        @if (badge) {
          <span
            class="rounded-full border border-[rgba(217,201,255,0.2)] bg-[rgba(34,34,59,0.7)] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
          >
            {{ badge }}
          </span>
        }
      </div>

      <h3 class="mt-4 text-base font-semibold text-[var(--text-primary)]">
        {{ title }}
      </h3>
      <p class="mt-1.5 text-[13px] leading-relaxed text-[var(--text-muted)]">
        {{ description }}
      </p>

      @if (tags.length > 0) {
        <div class="mt-auto pt-4 flex flex-wrap gap-1.5">
          @for (tag of tags; track tag) {
            <span
              class="rounded-[var(--radius-sm)] border border-[rgba(217,201,255,0.12)] bg-[rgba(0,0,0,0.55)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]"
            >
              {{ tag }}
            </span>
          }
        </div>
      }
    </article>
  `,
})
export class FeatureCardComponent {
  @Input({ required: true }) title = '';
  @Input({ required: true }) description = '';
  @Input() badge = '';
  @Input() tags: string[] = [];
}
