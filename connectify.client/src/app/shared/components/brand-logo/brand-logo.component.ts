import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-brand-logo',
  standalone: true,
  imports: [RouterLink],
  template: `
    <a
      [routerLink]="link"
      class="inline-flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] rounded-lg"
      aria-label="Connectify home"
    >
      <span
        class="relative flex items-center justify-center rounded-[10px] border border-[rgba(217,201,255,0.28)] bg-[var(--accent-dark)] shadow-[0_0_20px_rgba(122,92,255,0.28)] transition-all duration-300 group-hover:border-[var(--primary)] group-hover:shadow-[0_0_26px_rgba(122,92,255,0.5)]"
        [class]="compact ? 'h-8 w-8' : 'h-9 w-9'"
      >
        <svg
          [class]="compact ? 'h-4.5 w-4.5' : 'h-5 w-5'"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M7 8.5L12 5.5L17 8.5V15.5L12 18.5L7 15.5V8.5Z"
            stroke="var(--border-color)"
            stroke-opacity="0.55"
            stroke-width="1.5"
            stroke-linejoin="round"
          />
          <circle cx="12" cy="5.5" r="2.2" fill="var(--primary)" />
          <circle cx="7" cy="15.5" r="2" fill="var(--text-primary)" />
          <circle cx="17" cy="15.5" r="2" fill="var(--text-secondary)" />
          <path
            d="M12 7.7V12M12 12L8.6 14.3M12 12L15.4 14.3"
            stroke="var(--primary)"
            stroke-width="1.6"
            stroke-linecap="round"
          />
        </svg>
      </span>
      @if (showWordmark) {
        <span
          class="font-bold tracking-tight text-[var(--text-primary)]"
          [class]="compact ? 'text-base' : 'text-lg'"
        >
          Connect<span class="text-[var(--primary)]">ify</span>
        </span>
      }
    </a>
  `,
})
export class BrandLogoComponent {
  @Input() link = '/';
  @Input() compact = false;
  @Input() showWordmark = true;
}
