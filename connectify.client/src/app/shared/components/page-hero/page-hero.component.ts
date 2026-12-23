import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-page-hero',
  standalone: true,
  template: `
    <section
      class="relative overflow-hidden border-b border-[rgba(217,201,255,0.12)] bg-[var(--app-bg)]"
    >
      @if (image) {
        <img
          [src]="image"
          alt=""
          aria-hidden="true"
          class="hero-ken-burns pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-35"
        />
      }

      <div
        class="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/70 via-black/75 to-black"
        aria-hidden="true"
      ></div>
      <div
        class="orb-float pointer-events-none absolute left-[14%] top-[-15%] h-56 w-56 rounded-full bg-[rgba(122,92,255,0.2)] blur-[95px]"
        aria-hidden="true"
      ></div>

      <div
        class="relative z-10 mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16"
        [class]="align === 'center' ? 'text-center' : 'text-left'"
      >
        @if (eyebrow) {
          <span
            class="hero-enter hero-delay-1 inline-flex items-center gap-2 rounded-full border border-[rgba(217,201,255,0.24)] bg-black/55 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-secondary)] backdrop-blur-md"
          >
            <span class="h-1.5 w-1.5 rounded-full bg-[var(--primary)]"></span>
            {{ eyebrow }}
          </span>
        }

        <h1
          class="hero-enter hero-delay-2 mt-4 text-3xl font-extrabold leading-[1.1] tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl"
          [class]="align === 'center' ? 'mx-auto max-w-3xl' : 'max-w-3xl'"
        >
          {{ title }}
          @if (highlight) {
            <span class="text-gradient-animated"> {{ highlight }}</span>
          }
        </h1>

        @if (subtitle) {
          <p
            class="hero-enter hero-delay-3 mt-3.5 text-sm leading-relaxed text-[var(--text-secondary)]/85 sm:text-base"
            [class]="align === 'center' ? 'mx-auto max-w-xl' : 'max-w-xl'"
          >
            {{ subtitle }}
          </p>
        }

        <div class="hero-enter hero-delay-4 mt-6">
          <ng-content></ng-content>
        </div>
      </div>
    </section>
  `,
})
export class PageHeroComponent {
  @Input() eyebrow = '';
  @Input({ required: true }) title = '';
  @Input() highlight = '';
  @Input() subtitle = '';
  @Input() image = '';
  @Input() align: 'left' | 'center' = 'center';
}
