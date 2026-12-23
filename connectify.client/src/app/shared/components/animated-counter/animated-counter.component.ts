import {
  Component,
  ElementRef,
  Input,
  OnDestroy,
  AfterViewInit,
  signal,
} from '@angular/core';

@Component({
  selector: 'app-animated-counter',
  standalone: true,
  template: `
    <span class="tabular-nums">{{ displayValue() }}{{ suffix }}</span>
  `,
})
export class AnimatedCounterComponent implements AfterViewInit, OnDestroy {
  @Input({ required: true }) target = 0;
  @Input() suffix = '';
  @Input() duration = 1200;

  readonly displayValue = signal(0);

  private observer?: IntersectionObserver;
  private rafId?: number;
  private started = false;

  constructor(private readonly el: ElementRef<HTMLElement>) {}

  ngAfterViewInit(): void {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      this.displayValue.set(this.target);
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) && !this.started) {
          this.started = true;
          this.animate();
          this.observer?.disconnect();
        }
      },
      { threshold: 0.25 },
    );

    this.observer.observe(this.el.nativeElement);
  }

  private animate(): void {
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / this.duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      this.displayValue.set(Math.round(this.target * eased));
      if (progress < 1) {
        this.rafId = requestAnimationFrame(tick);
      }
    };
    this.rafId = requestAnimationFrame(tick);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    if (this.rafId !== undefined) {
      cancelAnimationFrame(this.rafId);
    }
  }
}
