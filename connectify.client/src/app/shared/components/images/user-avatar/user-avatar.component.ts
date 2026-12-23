import { Component, Input } from '@angular/core';
@Component({selector:'app-user-avatar',standalone:true,template:`
@if(src){<img [src]="src" [alt]="name" [class]="sizeClass" class="rounded-full border border-[#D9C9FF] object-cover"/>}
@else {<div [class]="sizeClass" class="flex items-center justify-center rounded-full border border-[#D9C9FF] bg-black font-semibold text-[#D9C9FF]">{{initials}}</div>}`})
export class UserAvatarComponent { @Input() src=''; @Input() name='User'; @Input() size:'sm'|'md'|'lg'='md'; get initials(){return this.name.split(' ').filter(Boolean).slice(0,2).map(x=>x[0].toUpperCase()).join('')||'U';} get sizeClass(){return this.size==='sm'?'h-8 w-8 text-xs':this.size==='lg'?'h-14 w-14 text-lg':'h-10 w-10 text-sm';} }
