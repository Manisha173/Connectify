import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollRevealDirective } from '../../../shared/directives/scroll-reveal.directive';
import { AnimatedCounterComponent } from '../../../shared/components/animated-counter/animated-counter.component';
import { VisualShowcaseCardComponent } from '../../../shared/components/cards/visual-showcase-card/visual-showcase-card.component';
import { EcosystemOrbitComponent } from '../../../shared/components/ecosystem-orbit/ecosystem-orbit.component';
import { JourneyFlowComponent } from '../../../shared/components/journey-flow/journey-flow.component';
import { RoleAccessPreviewComponent } from '../../../shared/components/role-access-preview/role-access-preview.component';
import {
  IMPACT_STATS,
  MARQUEE_TOPICS,
  PillarId,
  RELEASE_TILES,
  SHOWCASE_PILLARS,
} from './landing-data';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    RouterLink,
    ScrollRevealDirective,
    AnimatedCounterComponent,
    VisualShowcaseCardComponent,
    EcosystemOrbitComponent,
    JourneyFlowComponent,
    RoleAccessPreviewComponent,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  readonly marqueeTopics = MARQUEE_TOPICS;
  readonly impactStats = IMPACT_STATS;
  readonly pillars = SHOWCASE_PILLARS;
  readonly releaseTiles = RELEASE_TILES;

  readonly activePillarId = signal<PillarId>('communities');

  readonly activePillar = computed(
    () =>
      this.pillars.find((p) => p.id === this.activePillarId()) ??
      this.pillars[0],
  );

  selectPillar(id: PillarId): void {
    this.activePillarId.set(id);
  }
}
