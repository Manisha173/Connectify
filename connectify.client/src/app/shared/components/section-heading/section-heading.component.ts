import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-section-heading',
  standalone: true,
  template: `
    <div
      [class]="
        align === 'center'
          ? 'mx-auto max-w-2xl text-center'
          : 'max-w-2xl text-left'
      "
    >
      @if (eyebrow) {
        <span
          class="inline-flex items-center gap-1.5 rounded-full border border-[rgba(217,201,255,0.22)] bg-[rgba(34,34,59,0.65)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-secondary)]"
        >
          <span
            class="h-1.5 w-1.5 rounded-full bg-[var(--primary)]"
            aria-hidden="true"
          ></span>
          {{ eyebrow }}
        </span>
      }
      <h2
        class="mt-3 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl"
      >
        {{ title }}
        @if (highlight) {
          <span
            class="bg-gradient-to-r from-[var(--primary)] to-[var(--text-secondary)] bg-clip-text text-transparent"
          >
            {{ highlight }}
          </span>
        }
      </h2>
      @if (subtitle) {
        <p class="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)] sm:text-[15px]">
          {{ subtitle }}
        </p>
      }
    </div>
  `,
})
export class SectionHeadingComponent {
  @Input() eyebrow = '';
  @Input({ required: true }) title = '';
  @Input() highlight = '';
  @Input() subtitle = '';
  @Input() align: 'left' | 'center' = 'center';
}
