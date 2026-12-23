import { Injectable, NgZone, OnDestroy } from '@angular/core';
import Lenis from 'lenis';

export type ScrollListener = (progress: number, scrollY: number) => void;

@Injectable({
  providedIn: 'root',
})
export class SmoothScrollService implements OnDestroy {
  private lenis?: Lenis;
  private rafId?: number;
  private listeners = new Set<ScrollListener>();

  constructor(private readonly ngZone: NgZone) {}

  init(): void {
    if (this.lenis || typeof window === 'undefined') {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReducedMotion) {
      return;
    }

    this.ngZone.runOutsideAngular(() => {
      this.lenis = new Lenis({
        duration: 1.18,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        wheelMultiplier: 0.95,
        touchMultiplier: 1.35,
        anchors: true,
      });

      this.lenis.on('scroll', (instance: Lenis) => {
        const progress = Number.isFinite(instance.progress)
          ? Math.max(0, Math.min(1, instance.progress))
          : 0;
        const scrollY = instance.scroll ?? 0;
        for (const listener of this.listeners) {
          listener(progress, scrollY);
        }
      });

      const raf = (time: number) => {
        this.lenis?.raf(time);
        this.rafId = requestAnimationFrame(raf);
      };

      this.rafId = requestAnimationFrame(raf);
    });
  }

  onScroll(listener: ScrollListener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  scrollToTop(immediate = false): void {
    if (this.lenis) {
      this.lenis.scrollTo(0, { immediate });
    } else if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: immediate ? 'auto' : 'smooth' });
    }
  }

  resize(): void {
    this.lenis?.resize();
  }

  destroy(): void {
    if (this.rafId !== undefined) {
      cancelAnimationFrame(this.rafId);
      this.rafId = undefined;
    }
    this.lenis?.destroy();
    this.lenis = undefined;
  }

  ngOnDestroy(): void {
    this.destroy();
    this.listeners.clear();
  }
}
