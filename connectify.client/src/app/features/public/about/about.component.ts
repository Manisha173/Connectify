import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageHeroComponent } from '../../../shared/components/page-hero/page-hero.component';
import { AnimatedCounterComponent } from '../../../shared/components/animated-counter/animated-counter.component';
import { EcosystemOrbitComponent } from '../../../shared/components/ecosystem-orbit/ecosystem-orbit.component';
import { ScrollRevealDirective } from '../../../shared/directives/scroll-reveal.directive';
import { ABOUT_STORY_FRAMES, ABOUT_TECH_MARQUEE } from '../public-pages.data';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [
    RouterLink,
    PageHeroComponent,
    AnimatedCounterComponent,
    EcosystemOrbitComponent,
    ScrollRevealDirective,
  ],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css',
})
export class AboutComponent {
  readonly frames = ABOUT_STORY_FRAMES;
  readonly techMarquee = ABOUT_TECH_MARQUEE;

  readonly stats = [
    { target: 18, suffix: '+', label: 'Modules' },
    { target: 4, suffix: '', label: 'Roles' },
    { target: 3, suffix: '', label: 'Privacy Modes' },
    { target: 3, suffix: '', label: 'Releases' },
  ];
}
