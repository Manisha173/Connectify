import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageHeroComponent } from '../../../shared/components/page-hero/page-hero.component';
import { ScrollRevealDirective } from '../../../shared/directives/scroll-reveal.directive';
import { CommunityVisualItem, VISUAL_COMMUNITIES } from '../public-pages.data';

@Component({
  selector: 'app-public-communities',
  standalone: true,
  imports: [RouterLink, PageHeroComponent, ScrollRevealDirective],
  templateUrl: './public-communities.component.html',
  styleUrl: './public-communities.component.css',
})
export class PublicCommunitiesComponent {
  readonly searchQuery = signal('');
  readonly selectedPrivacy = signal<'All' | CommunityVisualItem['privacy']>('All');

  readonly privacyTabs: ('All' | CommunityVisualItem['privacy'])[] = [
    'All',
    'Public',
    'Restricted',
    'Private',
  ];

  readonly filteredCommunities = computed(() => {
    const query = this.searchQuery().trim().toLowerCase();
    const privacy = this.selectedPrivacy();

    return VISUAL_COMMUNITIES.filter((c) => {
      if (privacy !== 'All' && c.privacy !== privacy) {
        return false;
      }
      if (!query) {
        return true;
      }
      return (
        c.name.toLowerCase().includes(query) ||
        c.topic.toLowerCase().includes(query)
      );
    });
  });

  onSearch(event: Event): void {
    this.searchQuery.set((event.target as HTMLInputElement).value);
  }

  dotClass(privacy: CommunityVisualItem['privacy']): string {
    if (privacy === 'Public') return 'bg-[var(--success)]';
    if (privacy === 'Restricted') return 'bg-[var(--warning)]';
    return 'bg-[var(--primary)]';
  }
}
