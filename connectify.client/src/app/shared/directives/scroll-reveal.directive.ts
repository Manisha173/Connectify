import {
  Directive,
  ElementRef,
  Input,
  OnDestroy,
  OnInit,
  Renderer2,
} from '@angular/core';

@Directive({
  selector: '[appScrollReveal]',
  standalone: true,
})
export class ScrollRevealDirective implements OnInit, OnDestroy {
  @Input('appScrollReveal') variant: 'up' | 'left' | 'right' | 'scale' = 'up';
  @Input() revealDelay = 0;

  private observer?: IntersectionObserver;
  private cleanupTimer?: ReturnType<typeof setTimeout>;
  private unlistenEnd?: () => void;

  constructor(
    private readonly el: ElementRef<HTMLElement>,
    private readonly renderer: Renderer2,
  ) {}

  ngOnInit(): void {
    const node = this.el.nativeElement;

    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return;
    }

    this.renderer.addClass(node, 'reveal-init');
    this.renderer.addClass(node, `reveal-${this.variant}`);
    if (this.revealDelay > 0) {
      this.renderer.setStyle(node, 'transition-delay', `${this.revealDelay}ms`);
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            this.observer?.unobserve(node);
            requestAnimationFrame(() => {
              this.renderer.addClass(node, 'reveal-visible');
              this.scheduleCleanup(node);
            });
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' },
    );

    this.observer.observe(node);
  }

  private scheduleCleanup(node: HTMLElement): void {
    const clean = () => {
      if (this.cleanupTimer) {
        clearTimeout(this.cleanupTimer);
        this.cleanupTimer = undefined;
      }
      this.unlistenEnd?.();
      this.unlistenEnd = undefined;
      // Remove reveal classes & delay so subsequent hover transitions are instant and silky
      this.renderer.removeClass(node, 'reveal-init');
      this.renderer.removeClass(node, `reveal-${this.variant}`);
      this.renderer.removeClass(node, 'reveal-visible');
      this.renderer.removeStyle(node, 'transition-delay');
    };

    this.unlistenEnd = this.renderer.listen(node, 'transitionend', (e: TransitionEvent) => {
      if (e.target === node && e.propertyName === 'transform') {
        clean();
      }
    });

    // Safety fallback if transitionend does not fire (e.g., reduced motion or tab hidden)
    this.cleanupTimer = setTimeout(clean, 850 + this.revealDelay);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    if (this.cleanupTimer) {
      clearTimeout(this.cleanupTimer);
    }
    this.unlistenEnd?.();
  }
}
