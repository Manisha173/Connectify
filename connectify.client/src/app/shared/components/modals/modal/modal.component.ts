import { Component, Input, Output, EventEmitter } from '@angular/core';
@Component({selector:'app-modal',standalone:true,template:`
@if(open){<div class="fixed inset-0 z-50 flex items-center justify-center bg-black p-4" role="presentation" (click)="backdrop($event)">
 <section role="dialog" aria-modal="true" [attr.aria-label]="title" class="w-full max-w-lg rounded-xl border border-[#D9C9FF] bg-black p-5 shadow-2xl">
 <header class="mb-4 flex items-center justify-between"><h2 class="text-lg font-semibold text-[#F5F0FF]">{{title}}</h2><button type="button" aria-label="Close" class="text-[#D9C9FF] hover:text-[#7A5CFF]" (click)="close.emit()">✕</button></header>
 <ng-content></ng-content>
 </section></div>}`})
export class ModalComponent { @Input() open=false; @Input() title='Dialog'; @Input() closeOnBackdrop=true; @Output() close=new EventEmitter<void>(); backdrop(e:MouseEvent){if(e.target===e.currentTarget&&this.closeOnBackdrop)this.close.emit();} }
