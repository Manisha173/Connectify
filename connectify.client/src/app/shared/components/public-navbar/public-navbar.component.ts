import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  ViewChild,
  signal,
} from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { BrandLogoComponent } from '../brand-logo/brand-logo.component';
import { SmoothScrollService } from '../../../core/services/smooth-scroll.service';

interface NavLink {
  label: string;
  route: string;
  exact?: boolean;
}

@Component({
  selector: 'app-public-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, BrandLogoComponent],
  template: `
    <header
      class="sticky top-0 z-50 border-b border-[rgba(217,201,255,0.14)] bg-[rgba(0,0,0,0.82)] backdrop-blur-xl"
    >
      <div
        class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6"
      >
        <app-brand-logo [compact]="true"></app-brand-logo>

        <nav class="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
          @for (item of navLinks; track item.route) {
            <a
              [routerLink]="item.route"
              routerLinkActive="bg-[rgba(122,92,255,0.18)] text-[var(--text-primary)] border-[rgba(122,92,255,0.45)]"
              [routerLinkActiveOptions]="{ exact: !!item.exact }"
              class="rounded-[var(--radius-sm)] border border-transparent px-3 py-1.5 text-sm font-medium text-[var(--text-secondary)]/85 transition-colors hover:bg-[rgba(34,34,59,0.65)] hover:text-[var(--text-primary)]"
            >
              {{ item.label }}
            </a>
          }
        </nav>

        <div class="hidden items-center gap-2.5 md:flex">
          <a
            routerLink="/auth/login"
            class="rounded-[var(--radius-md)] border border-[rgba(217,201,255,0.28)] px-4 py-1.5 text-sm font-medium text-[var(--text-secondary)] transition-all hover:border-[var(--primary)] hover:text-[var(--text-primary)]"
          >
            Login
          </a>
          <a
            routerLink="/auth/register"
            class="rounded-[var(--radius-md)] bg-[var(--primary)] px-4 py-1.5 text-sm font-semibold text-white shadow-[0_0_18px_rgba(122,92,255,0.35)] transition-all hover:bg-[var(--primary-hover)] hover:shadow-[0_0_24px_rgba(122,92,255,0.5)]"
          >
            Register
          </a>
        </div>

        <button
          type="button"
          class="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-md)] border border-[rgba(217,201,255,0.22)] text-[var(--text-secondary)] md:hidden hover:border-[var(--primary)]"
          (click)="mobileMenuOpen.set(!mobileMenuOpen())"
          [attr.aria-expanded]="mobileMenuOpen()"
          aria-label="Toggle navigation menu"
        >
          @if (!mobileMenuOpen()) {
            <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 7H20M4 12H20M4 17H20" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
            </svg>
          } @else {
            <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 6L18 18M18 6L6 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
            </svg>
          }
        </button>
      </div>

      @if (mobileMenuOpen()) {
        <div
          class="border-t border-[rgba(217,201,255,0.12)] bg-[rgba(0,0,0,0.96)] px-4 pb-4 pt-2 md:hidden"
        >
          <div class="flex flex-col gap-1">
            @for (item of navLinks; track item.route) {
              <a
                [routerLink]="item.route"
                routerLinkActive="bg-[rgba(122,92,255,0.18)] text-[var(--text-primary)]"
                [routerLinkActiveOptions]="{ exact: !!item.exact }"
                (click)="mobileMenuOpen.set(false)"
                class="rounded-[var(--radius-sm)] px-3 py-2 text-sm font-medium text-[var(--text-secondary)] hover:bg-[rgba(34,34,59,0.7)]"
              >
                {{ item.label }}
              </a>
            }
          </div>
          <div class="mt-3 grid grid-cols-2 gap-2.5">
            <a
              routerLink="/auth/login"
              (click)="mobileMenuOpen.set(false)"
              class="rounded-[var(--radius-md)] border border-[rgba(217,201,255,0.3)] py-2 text-center text-sm font-medium text-[var(--text-secondary)]"
            >
              Login
            </a>
            <a
              routerLink="/auth/register"
              (click)="mobileMenuOpen.set(false)"
              class="rounded-[var(--radius-md)] bg-[var(--primary)] py-2 text-center text-sm font-semibold text-white"
            >
              Register
            </a>
          </div>
        </div>
      }

      <!-- Subtle glowing violet scroll progress bar -->
      <div
        class="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] overflow-hidden bg-transparent"
        aria-hidden="true"
      >
        <div
          #progressBar
          class="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-[var(--primary)] via-[var(--text-secondary)] to-[var(--primary)] shadow-[0_0_10px_rgba(122,92,255,0.75)] will-change-transform"
        ></div>
      </div>
    </header>
  `,
})
export class PublicNavbarComponent implements AfterViewInit, OnDestroy {
  @ViewChild('progressBar') private progressBar?: ElementRef<HTMLDivElement>;
  private unsubscribeScroll?: () => void;

  readonly mobileMenuOpen = signal(false);

  readonly navLinks: NavLink[] = [
    { label: 'Home', route: '/', exact: true },
    { label: 'Explore', route: '/explore' },
    { label: 'Communities', route: '/public-communities' },
    { label: 'About', route: '/about' },
    { label: 'Contact', route: '/contact' },
  ];

  constructor(private readonly smoothScroll: SmoothScrollService) { }

  ngAfterViewInit(): void {
    this.unsubscribeScroll = this.smoothScroll.onScroll((progress) => {
      const bar = this.progressBar?.nativeElement;
      if (bar) {
        bar.style.transform = `scaleX(${progress})`;
      }
    });
  }

  ngOnDestroy(): void {
    this.unsubscribeScroll?.();
  }
}
