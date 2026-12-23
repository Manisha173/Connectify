import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-visual-showcase-card',
  standalone: true,
  imports: [RouterLink],
  template: `
    <a
      [routerLink]="link"
      class="group relative block h-full min-h-[260px] overflow-hidden rounded-[var(--radius-xl)] border border-[rgba(217,201,255,0.16)] bg-[var(--accent-dark)] transition-all duration-500 hover:border-[var(--primary)] hover:shadow-[0_24px_56px_rgba(122,92,255,0.22)]"
    >
      <!-- Full-bleed Photo / 3D Visual with Hover Zoom -->
      <img
        [src]="image"
        [alt]="title"
        loading="lazy"
        class="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
      />

      <!-- Gradient Veil -->
      <div
        class="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-black/15 transition-opacity duration-500 group-hover:via-black/55"
        aria-hidden="true"
      ></div>
      <div
        class="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[rgba(122,92,255,0.22)] via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        aria-hidden="true"
      ></div>

      <!-- Top Tag Pill -->
      @if (badge) {
        <div class="absolute left-5 top-5 flex items-center gap-2">
          <span
            class="inline-flex items-center gap-1.5 rounded-full border border-[rgba(217,201,255,0.28)] bg-black/55 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--text-secondary)] backdrop-blur-md"
          >
            @if (liveDot) {
              <span class="h-1.5 w-1.5 rounded-full bg-[var(--danger)] animate-pulse"></span>
            }
            {{ badge }}
          </span>
        </div>
      }

      <!-- Bottom Minimal Copy -->
      <div class="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
        <div class="max-w-md transition-transform duration-500 ease-out group-hover:-translate-y-1">
          <h3 class="text-xl font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl">
            {{ title }}
          </h3>
          <p class="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]/85 sm:text-sm">
            {{ caption }}
          </p>
        </div>

        <span
          class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[rgba(217,201,255,0.35)] bg-black/45 text-[var(--text-primary)] backdrop-blur-md transition-all duration-300 group-hover:border-[var(--primary)] group-hover:bg-[var(--primary)] group-hover:translate-x-1 group-hover:-translate-y-1"
          aria-hidden="true"
        >
          <svg class="h-4 w-4" viewBox="0 0 16 16" fill="none">
            <path
              d="M4.5 11.5L11.5 4.5M11.5 4.5H6M11.5 4.5V10"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </span>
      </div>
    </a>
  `,
})
export class VisualShowcaseCardComponent {
  @Input({ required: true }) image = '';
  @Input({ required: true }) title = '';
  @Input({ required: true }) caption = '';
  @Input() badge = '';
  @Input() liveDot = false;
  @Input() link = '/auth/register';
}
