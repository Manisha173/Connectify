import { Component, EventEmitter, Input, Output } from '@angular/core';
@Component({
 selector: 'app-outline-button', standalone: true,
 template: `<button [type]="type" [disabled]="disabled" [class]="classes" (click)="clicked.emit($event)"><ng-content></ng-content></button>`
})
export class OutlineButtonComponent {
 @Input() type: 'button'|'submit'|'reset'='button'; @Input() disabled=false;
 @Input() fullWidth=false; @Output() clicked=new EventEmitter<MouseEvent>();
 get classes(){return `inline-flex items-center justify-center rounded-lg border border-[#D9C9FF] bg-black px-5 py-2.5 text-sm font-semibold text-[#D9C9FF] hover:border-[#7A5CFF] hover:text-[#F5F0FF] disabled:opacity-50 ${this.fullWidth?'w-full':''}`;}
}
