import { Component, Input } from '@angular/core';
@Component({selector:'app-loading-spinner',standalone:true,template:`<div class="flex items-center justify-center gap-3 text-sm text-[#D9C9FF]" role="status"><span [class]="sizeClass" class="animate-spin rounded-full border-2 border-[#7A5CFF] border-t-transparent"></span>{{label}}</div>`})
export class LoadingSpinnerComponent { @Input() label='Loading...'; @Input() size:'sm'|'md'|'lg'='md'; get sizeClass(){return this.size==='sm'?'h-4 w-4':this.size==='lg'?'h-10 w-10':'h-6 w-6';} }
