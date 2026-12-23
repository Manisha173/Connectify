import { Component, OnDestroy, OnInit } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { Subscription, filter } from 'rxjs';
import { PublicNavbarComponent } from '../../shared/components/public-navbar/public-navbar.component';
import { PublicFooterComponent } from '../../shared/components/public-footer/public-footer.component';
import { SmoothScrollService } from '../../core/services/smooth-scroll.service';

@Component({
  selector: 'app-public-layout',
  imports: [RouterOutlet, PublicNavbarComponent, PublicFooterComponent],
  templateUrl: './public-layout.component.html',
  styleUrl: './public-layout.component.css',
})
export class PublicLayoutComponent implements OnInit, OnDestroy {
  private navSub?: Subscription;

  constructor(
    private readonly smoothScroll: SmoothScrollService,
    private readonly router: Router,
  ) {}

  ngOnInit(): void {
    this.smoothScroll.init();

    this.navSub = this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => {
        // Recalculate scrollable height after route change
        requestAnimationFrame(() => {
          this.smoothScroll.resize();
          if (!this.router.url.includes('#')) {
            this.smoothScroll.scrollToTop(true);
          }
        });
      });
  }

  ngOnDestroy(): void {
    this.navSub?.unsubscribe();
    this.smoothScroll.destroy();
  }
}
