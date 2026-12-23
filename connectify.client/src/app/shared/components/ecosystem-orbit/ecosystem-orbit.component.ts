import { Component, OnDestroy, OnInit, computed, signal } from '@angular/core';

interface OrbitNode {
  id: string;
  label: string;
  tag: string;
  summary: string;
  angleDeg: number;
  ring: 'inner' | 'outer';
  accent: string;
}

@Component({
  selector: 'app-ecosystem-orbit',
  standalone: true,
  template: `
    <div class="relative mx-auto flex max-w-5xl flex-col items-center">
      <!-- Responsive Interactive Orbit Stage -->
      <div
        class="orbit-stage relative mx-auto flex aspect-square w-full max-w-[360px] items-center justify-center sm:max-w-[430px]"
        (mouseenter)="paused.set(true)"
        (mouseleave)="paused.set(false)"
      >
        <!-- Outer Glow Ring -->
        <div
          class="pointer-events-none absolute inset-[6%] rounded-full border border-dashed border-[rgba(217,201,255,0.2)] orbit-spin-slow"
          [class.orbit-paused]="paused()"
          aria-hidden="true"
        >
          <span
            class="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[var(--primary)] shadow-[0_0_12px_var(--primary)]"
          ></span>
          <span
            class="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[var(--text-secondary)] shadow-[0_0_10px_var(--text-secondary)]"
          ></span>
        </div>

        <!-- Middle Ring -->
        <div
          class="pointer-events-none absolute inset-[21%] rounded-full border border-[rgba(122,92,255,0.28)] orbit-spin-reverse"
          [class.orbit-paused]="paused()"
          aria-hidden="true"
        >
          <span
            class="absolute left-0 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--success)] shadow-[0_0_10px_var(--success)]"
          ></span>
        </div>

        <!-- Inner Core Pulse Halo -->
        <div
          class="pointer-events-none absolute h-36 w-36 rounded-full bg-[rgba(122,92,255,0.22)] blur-2xl core-pulse sm:h-44 sm:w-44"
          aria-hidden="true"
        ></div>

        <!-- Center Connectify Hub -->
        <div
          class="relative z-10 flex h-24 w-24 flex-col items-center justify-center rounded-full border border-[rgba(217,201,255,0.35)] bg-gradient-to-b from-[var(--accent-dark)] to-black text-center shadow-[0_0_40px_rgba(122,92,255,0.38)] sm:h-28 sm:w-28"
        >
          <svg class="h-6 w-6 text-[var(--primary)] sm:h-7 sm:w-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M7 8.5L12 5.5L17 8.5V15.5L12 18.5L7 15.5V8.5Z"
              stroke="var(--border-color)"
              stroke-opacity="0.55"
              stroke-width="1.4"
              stroke-linejoin="round"
            />
            <circle cx="12" cy="5.5" r="2.1" fill="var(--primary)" />
            <circle cx="7" cy="15.5" r="1.9" fill="var(--text-primary)" />
            <circle cx="17" cy="15.5" r="1.9" fill="var(--text-secondary)" />
            <path
              d="M12 7.6V12M12 12L8.6 14.3M12 12L15.4 14.3"
              stroke="var(--primary)"
              stroke-width="1.5"
              stroke-linecap="round"
            />
          </svg>
          <span class="mt-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--text-primary)]">
            Connectify
          </span>
        </div>

        <!-- Clickable / Hoverable Module Nodes -->
        @for (node of nodes; track node.id) {
          <button
            type="button"
            (click)="selectNode(node.id)"
            (mouseenter)="selectNode(node.id)"
            [style.transform]="nodePosition(node)"
            class="orbit-node group absolute left-1/2 top-1/2 z-20 -ml-[52px] -mt-[19px] flex w-[104px] items-center justify-center gap-1.5 rounded-full border px-2.5 py-2 text-[11px] font-semibold backdrop-blur-md transition-all duration-300 sm:-ml-[58px] sm:w-[116px]"
            [class]="
              activeId() === node.id
                ? 'border-[var(--primary)] bg-[var(--primary)] text-white shadow-[0_0_24px_rgba(122,92,255,0.65)] scale-105'
                : 'border-[rgba(217,201,255,0.22)] bg-[rgba(12,12,20,0.88)] text-[var(--text-secondary)] hover:border-[var(--primary)] hover:text-[var(--text-primary)]'
            "
          >
            <span
              class="h-1.5 w-1.5 shrink-0 rounded-full"
              [style.background]="activeId() === node.id ? '#FFFFFF' : node.accent"
            ></span>
            <span class="truncate">{{ node.label }}</span>
          </button>
        }
      </div>

      <!-- Compact Live Readout Pill -->
      @let current = activeNode();
      <div
        [attr.data-node]="current.id"
        class="node-readout mt-4 flex w-full max-w-xl items-center justify-between gap-4 rounded-[var(--radius-lg)] border border-[rgba(217,201,255,0.2)] bg-gradient-to-r from-[rgba(34,34,59,0.5)] via-[rgba(10,10,18,0.92)] to-[rgba(34,34,59,0.5)] px-5 py-3.5 shadow-[0_8px_28px_rgba(122,92,255,0.14)]"
      >
        <div class="min-w-0">
          <div class="flex items-center gap-2">
            <span
              class="h-2 w-2 rounded-full"
              [style.background]="current.accent"
            ></span>
            <span class="text-sm font-bold text-[var(--text-primary)]">
              {{ current.label }}
            </span>
            <span
              class="rounded-full border border-[rgba(217,201,255,0.18)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
            >
              {{ current.tag }}
            </span>
          </div>
          <p class="mt-1 text-xs text-[var(--text-muted)]">
            {{ current.summary }}
          </p>
        </div>

        <span
          class="hidden shrink-0 font-mono-code text-[10px] uppercase tracking-widest text-[var(--primary)] sm:inline"
        >
          Connected
        </span>
      </div>
    </div>
  `,
  styles: [
    `
      .orbit-stage { --orbit-r: 120px; }
      @media (min-width: 640px) {
        .orbit-stage { --orbit-r: 158px; }
      }
      @keyframes orbitSpin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }
      @keyframes corePulse {
        0%, 100% { transform: scale(0.92); opacity: 0.7; }
        50% { transform: scale(1.14); opacity: 1; }
      }
      @keyframes readoutIn {
        from { opacity: 0; transform: translateY(6px); }
        to { opacity: 1; transform: translateY(0); }
      }
      .orbit-spin-slow { animation: orbitSpin 28s linear infinite; }
      .orbit-spin-reverse { animation: orbitSpin 20s linear infinite reverse; }
      .orbit-paused { animation-play-state: paused; }
      .core-pulse { animation: corePulse 4s ease-in-out infinite; }
      .node-readout { animation: readoutIn 0.3s ease-out; }
      @media (prefers-reduced-motion: reduce) {
        .orbit-spin-slow, .orbit-spin-reverse, .core-pulse, .node-readout { animation: none !important; }
      }
    `,
  ],
})
export class EcosystemOrbitComponent implements OnInit, OnDestroy {
  readonly activeId = signal<string>('communities');
  readonly paused = signal<boolean>(false);

  private cycleTimer?: ReturnType<typeof setInterval>;

  readonly nodes: OrbitNode[] = [
    {
      id: 'communities',
      label: 'Communities',
      tag: 'Core',
      summary: 'Public, restricted & private spaces with custom rules and approvals.',
      angleDeg: -90,
      ring: 'outer',
      accent: '#7A5CFF',
    },
    {
      id: 'qa',
      label: 'Q&A Hub',
      tag: 'Knowledge',
      summary: 'Tagged questions, code snippets, voting & accepted answers.',
      angleDeg: -30,
      ring: 'outer',
      accent: '#22C55E',
    },
    {
      id: 'chat',
      label: 'Live Chat',
      tag: 'SignalR',
      summary: '1:1 & group messaging with online status, typing & read receipts.',
      angleDeg: 30,
      ring: 'outer',
      accent: '#D9C9FF',
    },
    {
      id: 'calls',
      label: 'Calls & Live',
      tag: 'WebRTC',
      summary: 'Audio/video calling, screen sharing & scheduled live sessions.',
      angleDeg: 90,
      ring: 'outer',
      accent: '#EF4444',
    },
    {
      id: 'ai',
      label: 'RAG AI',
      tag: 'Assistant',
      summary: 'Summaries, roadmaps & explanations with authorized citations.',
      angleDeg: 150,
      ring: 'outer',
      accent: '#7A5CFF',
    },
    {
      id: 'rep',
      label: 'Reputation',
      tag: 'Trust',
      summary: 'Points ledger, badges, leaderboards & Verified Expert status.',
      angleDeg: 210,
      ring: 'outer',
      accent: '#F59E0B',
    },
  ];

  readonly activeNode = computed(
    () => this.nodes.find((n) => n.id === this.activeId()) ?? this.nodes[0],
  );

  ngOnInit(): void {
    if (typeof window === 'undefined') {
      return;
    }
    this.cycleTimer = setInterval(() => {
      if (this.paused()) {
        return;
      }
      const idx = this.nodes.findIndex((n) => n.id === this.activeId());
      const next = this.nodes[(idx + 1) % this.nodes.length];
      this.activeId.set(next.id);
    }, 3200);
  }

  ngOnDestroy(): void {
    if (this.cycleTimer) {
      clearInterval(this.cycleTimer);
    }
  }

  selectNode(id: string): void {
    this.activeId.set(id);
  }

  nodePosition(node: OrbitNode): string {
    const rad = (node.angleDeg * Math.PI) / 180;
    const cos = Math.cos(rad).toFixed(4);
    const sin = Math.sin(rad).toFixed(4);
    return `translate(calc(${cos} * var(--orbit-r, 148px)), calc(${sin} * var(--orbit-r, 148px)))`;
  }
}
