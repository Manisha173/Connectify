import { Directive, ElementRef, HostListener } from '@angular/core';
@Directive({ selector: '[appTrimValue]', standalone: true })
export class TrimValueDirective {
  constructor(private el: ElementRef<HTMLInputElement>) {}
  @HostListener('blur') trim() {
    this.el.nativeElement.value = this.el.nativeElement.value.trim();
    this.el.nativeElement.dispatchEvent(new Event('input', { bubbles: true }));
  }
}
