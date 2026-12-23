import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageHeroComponent } from '../../../shared/components/page-hero/page-hero.component';
import { ScrollRevealDirective } from '../../../shared/directives/scroll-reveal.directive';
import {
  EXPLORE_VISUAL_ITEMS,
  ExploreType,
  ExploreVisualItem,
} from '../public-pages.data';

@Component({
  selector: 'app-explore',
  standalone: true,
  imports: [RouterLink, PageHeroComponent, ScrollRevealDirective],
  templateUrl: './explore.component.html',
  styleUrl: './explore.component.css',
})
export class ExploreComponent {
  readonly searchQuery = signal('');
  readonly activeType = signal<ExploreType>('all');

  readonly tabs: { id: ExploreType; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'qa', label: 'Q&A' },
    { id: 'post', label: 'Posts' },
    { id: 'live', label: 'Live' },
    { id: 'expert', label: 'Experts' },
  ];

  readonly filteredItems = computed(() => {
    const query = this.searchQuery().trim().toLowerCase();
    const type = this.activeType();

    return EXPLORE_VISUAL_ITEMS.filter((item) => {
      if (type !== 'all' && item.type !== type) {
        return false;
      }
      if (!query) {
        return true;
      }
      return (
        item.title.toLowerCase().includes(query) ||
        item.badge.toLowerCase().includes(query) ||
        item.meta.toLowerCase().includes(query)
      );
    });
  });

  onSearch(event: Event): void {
    this.searchQuery.set((event.target as HTMLInputElement).value);
  }

  cardSpanClass(index: number): string {
    const total = this.filteredItems().length;

    if (this.activeType() === 'all' && !this.searchQuery().trim() && total === 6) {
      // Balanced 12-column bento rows: (7+5), (5+7), (6+6)
      const spans = [
        'md:col-span-7',
        'md:col-span-5',
        'md:col-span-5',
        'md:col-span-7',
        'md:col-span-6',
        'md:col-span-6',
      ];
      return spans[index] ?? 'md:col-span-6';
    }

    if (total === 1) {
      return 'md:col-span-12';
    }
    if (total === 2) {
      return 'md:col-span-6';
    }
    if (total === 3) {
      return 'md:col-span-4';
    }
    if (total % 2 === 1 && index === total - 1) {
      return 'md:col-span-12';
    }
    return 'md:col-span-6';
  }

  toneClass(tone?: ExploreVisualItem['tone']): string {
    switch (tone) {
      case 'green':
        return 'border-[rgba(34,197,94,0.4)] text-[var(--success)]';
      case 'amber':
        return 'border-[rgba(245,158,11,0.42)] text-[var(--warning)]';
      case 'red':
        return 'border-[rgba(239,68,68,0.45)] text-[var(--danger)]';
      default:
        return 'border-[rgba(217,201,255,0.3)] text-[var(--text-secondary)]';
    }
  }
}
