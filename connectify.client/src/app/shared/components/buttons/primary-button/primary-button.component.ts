import { Component, EventEmitter, Input, Output } from '@angular/core';
@Component({
  selector: 'app-primary-button',
  standalone: true,
  template: `<button
    [type]="type"
    [disabled]="disabled || loading"
    [class]="classes"
    (click)="clicked.emit($event)"
    [attr.aria-busy]="loading"
  >
    @if (loading) {
      <span
        class="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
      ></span>
    }
    <ng-content></ng-content>
  </button>`,
})
export class PrimaryButtonComponent {
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
  @Input() disabled = false;
  @Input() loading = false;
  @Input() fullWidth = false;
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Output() clicked = new EventEmitter<MouseEvent>();
  get classes() {
    return `inline-flex items-center justify-center gap-2 rounded-lg bg-[#7A5CFF] text-[#F5F0FF] font-semibold hover:bg-[#5B3CE6] focus:outline-none focus:ring-2 focus:ring-[#7A5CFF] disabled:opacity-50 disabled:cursor-not-allowed transition ${this.size === 'sm' ? 'px-3 py-1.5 text-sm' : this.size === 'lg' ? 'px-7 py-3' : 'px-5 py-2.5'} ${this.fullWidth ? 'w-full' : ''}`;
  }
}
