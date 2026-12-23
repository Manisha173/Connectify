import { Component, EventEmitter, Input, Output } from '@angular/core';
@Component({
  selector: 'app-icon-button',
  standalone: true,
  template: `<button
    [type]="type"
    [disabled]="disabled"
    [attr.aria-label]="ariaLabel"
    [title]="ariaLabel"
    class="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#D9C9FF] bg-black text-[#D9C9FF] hover:text-[#7A5CFF] disabled:opacity-50"
    (click)="clicked.emit($event)"
  >
    <ng-content></ng-content>
  </button>`,
})
export class IconButtonComponent {
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
  @Input() disabled = false;
  @Input() ariaLabel = 'Action';
  @Output() clicked = new EventEmitter<MouseEvent>();
}
