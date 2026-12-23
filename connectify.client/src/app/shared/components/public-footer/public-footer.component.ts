import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BrandLogoComponent } from '../brand-logo/brand-logo.component';

@Component({
  selector: 'app-public-footer',
  standalone: true,
  imports: [RouterLink, BrandLogoComponent],
  template: `
    <footer
      class="border-t border-[rgba(217,201,255,0.14)] bg-[rgba(0,0,0,0.96)]"
    >
      <div class="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div class="grid gap-8 md:grid-cols-12">
          <div class="md:col-span-5">
            <app-brand-logo [compact]="true"></app-brand-logo>
            <p class="mt-3 max-w-xs text-xs leading-relaxed text-[var(--text-muted)]">
              Interest-based community and collaboration platform combining
              topic communities, structured Q&amp;A, real-time chat, live
              sessions, and context-aware AI assistance.
            </p>
            <div class="mt-4 flex flex-wrap gap-2">
              <span
                class="rounded-full border border-[rgba(217,201,255,0.16)] bg-[rgba(34,34,59,0.5)] px-2.5 py-0.5 text-[10px] font-medium text-[var(--text-secondary)]"
              >
                Communities
              </span>
              <span
                class="rounded-full border border-[rgba(217,201,255,0.16)] bg-[rgba(34,34,59,0.5)] px-2.5 py-0.5 text-[10px] font-medium text-[var(--text-secondary)]"
              >
                Q&amp;A
              </span>
              <span
                class="rounded-full border border-[rgba(217,201,255,0.16)] bg-[rgba(34,34,59,0.5)] px-2.5 py-0.5 text-[10px] font-medium text-[var(--text-secondary)]"
              >
                WebRTC Live
              </span>
              <span
                class="rounded-full border border-[rgba(217,201,255,0.16)] bg-[rgba(34,34,59,0.5)] px-2.5 py-0.5 text-[10px] font-medium text-[var(--text-secondary)]"
              >
                RAG AI
              </span>
            </div>
          </div>

          <div class="grid grid-cols-3 gap-6 md:col-span-7">
            <div>
              <h3 class="text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                Explore
              </h3>
              <ul class="mt-3 space-y-2 text-xs text-[var(--text-muted)]">
                <li>
                  <a routerLink="/" fragment="communities" class="hover:text-[var(--text-secondary)] transition-colors">
                    Communities
                  </a>
                </li>
                <li>
                  <a routerLink="/" fragment="features" class="hover:text-[var(--text-secondary)] transition-colors">
                    Modules
                  </a>
                </li>
                <li>
                  <a routerLink="/" fragment="roadmap" class="hover:text-[var(--text-secondary)] transition-colors">
                    Release Plan
                  </a>
                </li>
                <li>
                  <a routerLink="/explore" class="hover:text-[var(--text-secondary)] transition-colors">
                    Explore Hub
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 class="text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                Platform
              </h3>
              <ul class="mt-3 space-y-2 text-xs text-[var(--text-muted)]">
                <li>
                  <a routerLink="/about" class="hover:text-[var(--text-secondary)] transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a routerLink="/contact" class="hover:text-[var(--text-secondary)] transition-colors">
                    Contact
                  </a>
                </li>
                <li>
                  <a routerLink="/auth/login" class="hover:text-[var(--text-secondary)] transition-colors">
                    Sign In
                  </a>
                </li>
                <li>
                  <a routerLink="/auth/register" class="hover:text-[var(--text-secondary)] transition-colors">
                    Register
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 class="text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                Trust
              </h3>
              <ul class="mt-3 space-y-2 text-xs text-[var(--text-muted)]">
                <li>
                  <a routerLink="/" fragment="roadmap" class="hover:text-[var(--text-secondary)] transition-colors">
                    Roadmap
                  </a>
                </li>
                <li>
                  <a routerLink="/privacy-policy" class="hover:text-[var(--text-secondary)] transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a routerLink="/terms-conditions" class="hover:text-[var(--text-secondary)] transition-colors">
                    Terms of Use
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div
          class="mt-8 flex flex-col items-center justify-between gap-2 border-t border-[rgba(217,201,255,0.1)] pt-5 text-[11px] text-[var(--text-muted)] sm:flex-row"
        >
          <p>&copy; {{ currentYear }} Connectify. All rights reserved.</p>
          <p>Designed for focused learning &amp; community collaboration.</p>
        </div>
      </div>
    </footer>
  `,
})
export class PublicFooterComponent {
  readonly currentYear = new Date().getFullYear();
}
