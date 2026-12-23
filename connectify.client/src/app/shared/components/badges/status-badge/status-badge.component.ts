import { Component, Input } from '@angular/core';
@Component({
  selector: 'app-status-badge',
  standalone: true,
  template: `<span
    class="inline-flex rounded-full border border-[#D9C9FF] px-2.5 py-1 text-xs font-medium text-[#D9C9FF]"
    >{{ text }}</span
  >`,
})
export class StatusBadgeComponent {
  @Input() text = 'Status';
}
