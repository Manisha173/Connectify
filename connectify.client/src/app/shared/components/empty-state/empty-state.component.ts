import { Component, Input } from '@angular/core';
@Component({
  selector: 'app-empty-state',
  standalone: true,
  template: `<div
    class="rounded-xl border border-dashed border-[#D9C9FF] bg-black p-8 text-center"
  >
    <h3 class="font-semibold text-[#F5F0FF]">{{ title }}</h3>
    <p class="mt-2 text-sm text-[#6B7280]">{{ description }}</p>
    <ng-content></ng-content>
  </div>`,
})
export class EmptyStateComponent {
  @Input() title = 'Nothing here yet';
  @Input() description = 'There is no data to display.';
}
