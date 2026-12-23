import { Component, Input } from '@angular/core';
@Component({selector:'app-stat-card',standalone:true,template:`
<div class="rounded-xl border border-[#D9C9FF] bg-black p-5"><p class="text-sm text-[#6B7280]">{{label}}</p><div class="mt-2 text-2xl font-bold text-[#F5F0FF]">{{value}}</div><p class="mt-1 text-xs text-[#D9C9FF]">{{hint}}</p></div>`})
export class StatCardComponent { @Input() label='Total'; @Input() value:string|number=0; @Input() hint=''; }
