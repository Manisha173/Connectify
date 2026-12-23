import { Component, OnDestroy, OnInit, computed, signal } from '@angular/core';

interface AnimatedStep {
  number: string;
  label: string;
  caption: string;
  chips: string[];
  metricLabel: string;
}

@Component({
  selector: 'app-journey-flow',
  standalone: true,
  template: `
    <div
      class="rounded-[var(--radius-xl)] border border-[rgba(217,201,255,0.16)] bg-gradient-to-b from-[rgba(34,34,59,0.3)] to-[rgba(8,8,14,0.95)] p-5 shadow-[0_14px_40px_rgba(122,92,255,0.12)] sm:p-7"
      (mouseenter)="paused.set(true)"
      (mouseleave)="paused.set(false)"
    >
      <!-- Animated Progress Track + 5 Clickable Steps -->
      <div class="relative">
        <div
          class="pointer-events-none absolute left-0 right-0 top-5 hidden h-[2px] bg-[rgba(217,201,255,0.14)] md:block"
          aria-hidden="true"
        >
          <div
            class="h-full bg-gradient-to-r from-[var(--primary)] via-[var(--text-secondary)] to-[var(--primary)] shadow-[0_0_12px_var(--primary)] transition-all duration-700 ease-out"
            [style.width.%]="progressPercent()"
          ></div>
        </div>

        <div class="relative grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          @for (step of steps; track step.number; let idx = $index) {
            <button
              type="button"
              (click)="selectStep(idx)"
              class="group flex flex-col items-start text-left md:items-center md:text-center"
            >
              <span
                class="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border font-mono-code text-xs font-bold transition-all duration-500"
                [class]="
                  idx === activeIndex()
                    ? 'border-[var(--primary)] bg-[var(--primary)] text-white shadow-[0_0_24px_rgba(122,92,255,0.7)] scale-110'
                    : idx < activeIndex()
                      ? 'border-[var(--primary)] bg-[rgba(122,92,255,0.25)] text-[var(--text-primary)]'
                      : 'border-[rgba(217,201,255,0.22)] bg-black text-[var(--text-muted)] group-hover:border-[var(--primary)]'
                "
              >
                {{ step.number }}
              </span>
              <span
                class="mt-2.5 text-xs font-semibold transition-colors"
                [class]="
                  idx === activeIndex()
                    ? 'text-[var(--text-primary)]'
                    : 'text-[var(--text-secondary)]/70'
                "
              >
                {{ step.label }}
              </span>
            </button>
          }
        </div>
      </div>

      <!-- Morphing Micro-Animation Showcase Strip -->
      @let active = activeStep();
      <div
        [attr.data-step]="active.number"
        class="step-stage mt-6 flex flex-col items-start justify-between gap-4 rounded-[var(--radius-lg)] border border-[rgba(217,201,255,0.14)] bg-black/75 px-5 py-4 sm:flex-row sm:items-center"
      >
        <div class="max-w-lg">
          <p class="text-sm font-bold text-[var(--text-primary)]">
            <span class="mr-2 font-mono-code text-[var(--primary)]">{{ active.number }}</span>
            {{ active.label }}
          </p>
          <p class="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
            {{ active.caption }}
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-2">
          @for (chip of active.chips; track chip; let cIdx = $index) {
            <span
              class="chip-pop rounded-full border border-[rgba(122,92,255,0.35)] bg-[rgba(122,92,255,0.14)] px-3 py-1 text-[11px] font-medium text-[var(--text-secondary)]"
              [style.animation-delay.ms]="cIdx * 80"
            >
              {{ chip }}
            </span>
          }
          <span
            class="inline-flex items-center gap-1 rounded-full bg-[rgba(34,197,94,0.14)] border border-[rgba(34,197,94,0.3)] px-2.5 py-1 text-[10px] font-semibold text-[var(--success)]"
          >
            <span class="h-1.5 w-1.5 rounded-full bg-[var(--success)] animate-pulse"></span>
            {{ active.metricLabel }}
          </span>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      @keyframes stageIn {
        from { opacity: 0; transform: translate3d(0, 10px, 0); }
        to { opacity: 1; transform: translate3d(0, 0, 0); }
      }
      @keyframes chipPop {
        from { opacity: 0; transform: scale(0.88); }
        to { opacity: 1; transform: scale(1); }
      }
      .step-stage { animation: stageIn 0.36s cubic-bezier(0.22, 1, 0.36, 1); }
      .chip-pop { opacity: 0; animation: chipPop 0.32s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
      @media (prefers-reduced-motion: reduce) {
        .step-stage, .chip-pop { animation: none !important; opacity: 1 !important; }
      }
    `,
  ],
})
export class JourneyFlowComponent implements OnInit, OnDestroy {
  readonly activeIndex = signal(0);
  readonly paused = signal(false);

  private timer?: ReturnType<typeof setInterval>;

  readonly steps: AnimatedStep[] = [
    {
      number: '01',
      label: 'Pick Interests',
      caption: 'Tailor your workspace instantly by selecting topics you care about.',
      chips: ['C#', 'Angular', 'SQL Server'],
      metricLabel: 'Personalized Feed',
    },
    {
      number: '02',
      label: 'Join Spaces',
      caption: 'Enter public hubs immediately or request access to private groups.',
      chips: ['Public', 'Restricted', 'Private'],
      metricLabel: 'Role-Scoped Access',
    },
    {
      number: '03',
      label: 'Ask & Answer',
      caption: 'Post tagged questions with code snippets and accept the best fix.',
      chips: ['Code Snippets', 'Voting', 'Bookmarks'],
      metricLabel: '+25 Rep Awarded',
    },
    {
      number: '04',
      label: 'Chat & Go Live',
      caption: 'Switch smoothly into 1:1 chat, group calls, and live discussions.',
      chips: ['Typing Status', 'WebRTC', 'Screen Share'],
      metricLabel: 'Real-Time SignalR',
    },
    {
      number: '05',
      label: 'AI & Badges',
      caption: 'Summarize threads with grounded RAG citations and grow your trust rank.',
      chips: ['RAG Citations', 'Leaderboards', 'Verified Expert'],
      metricLabel: 'Auditable Ledger',
    },
  ];

  readonly activeStep = computed(() => this.steps[this.activeIndex()]);

  readonly progressPercent = computed(() => {
    const total = this.steps.length - 1;
    return (this.activeIndex() / total) * 100;
  });

  ngOnInit(): void {
    if (typeof window === 'undefined') {
      return;
    }
    this.timer = setInterval(() => {
      if (this.paused()) {
        return;
      }
      this.activeIndex.update((i) => (i + 1) % this.steps.length);
    }, 3400);
  }

  ngOnDestroy(): void {
    if (this.timer) {
      clearInterval(this.timer);
    }
  }

  selectStep(idx: number): void {
    this.activeIndex.set(idx);
  }
}
