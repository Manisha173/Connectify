import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({selector:'app-dropdown-menu',standalone:true,imports:[CommonModule],template:`
<div class="relative inline-block"><button type="button" class="rounded-lg border border-[#D9C9FF] px-3 py-2 text-[#D9C9FF]" (click)="open=!open">{{label}} ▾</button>
@if(open){<div class="absolute right-0 z-30 mt-2 min-w-40 rounded-lg border border-[#D9C9FF] bg-black p-1 shadow-xl">@for(item of items;track item){<button class="block w-full rounded px-3 py-2 text-left text-sm text-[#F5F0FF] hover:text-[#7A5CFF]" (click)="select(item)">{{item}}</button>}</div>}</div>`})
export class DropdownMenuComponent { @Input() label='Options'; @Input() items:string[]=[]; @Output() selected=new EventEmitter<string>(); open=false; select(v:string){this.selected.emit(v);this.open=false;} }
