import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BrandLogoComponent } from '../../../shared/components/brand-logo/brand-logo.component';

interface InterestOption {
  id: string;
  label: string;
  category: string;
}

@Component({
  selector: 'app-select-interests',
  standalone: true,
  imports: [RouterLink, BrandLogoComponent],
  templateUrl: './select-interests.component.html',
  styleUrl: './select-interests.component.css',
})
export class SelectInterestsComponent {
  readonly searchQuery = signal('');
  readonly selectedIds = signal<string[]>(['csharp', 'angular', 'sql']);

  readonly allInterests: InterestOption[] = [
    { id: 'csharp', label: 'C#', category: 'Backend' },
    { id: 'aspnet', label: 'ASP.NET Core', category: 'Backend' },
    { id: 'angular', label: 'Angular 19', category: 'Frontend' },
    { id: 'ts', label: 'TypeScript', category: 'Frontend' },
    { id: 'sql', label: 'SQL Server', category: 'Data' },
    { id: 'efcore', label: 'EF Core', category: 'Data' },
    { id: 'clean-arch', label: 'Clean Architecture', category: 'Architecture' },
    { id: 'sysdesign', label: 'System Design', category: 'Architecture' },
    { id: 'signalr', label: 'SignalR', category: 'Real-Time' },
    { id: 'webrtc', label: 'WebRTC', category: 'Real-Time' },
    { id: 'rag', label: 'AI & RAG', category: 'AI' },
    { id: 'python', label: 'Python', category: 'AI' },
    { id: 'docker', label: 'Docker', category: 'Cloud' },
    { id: 'cloud', label: 'Cloud & CI/CD', category: 'Cloud' },
    { id: 'uiux', label: 'UI/UX Design', category: 'Design' },
    { id: 'career', label: 'Career & Interviews', category: 'Growth' },
  ];

  readonly filteredInterests = computed(() => {
    const q = this.searchQuery().trim().toLowerCase();
    if (!q) return this.allInterests;
    return this.allInterests.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q),
    );
  });

  readonly selectedCount = computed(() => this.selectedIds().length);
  readonly meetsRecommendation = computed(() => this.selectedCount() >= 3);

  isSelected(id: string): boolean {
    return this.selectedIds().includes(id);
  }

  toggle(id: string): void {
    this.selectedIds.update((current) => {
      if (current.includes(id)) {
        return current.filter((x) => x !== id);
      }
      if (current.length >= 10) {
        return current;
      }
      return [...current, id];
    });
  }

  onSearch(event: Event): void {
    this.searchQuery.set((event.target as HTMLInputElement).value);
  }
}
