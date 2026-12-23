import { Component } from '@angular/core';

@Component({selector:'app-sidebar',standalone:true,template:`<aside class="h-full border-r border-[#D9C9FF] bg-black p-4 text-[#D9C9FF]"><ng-content></ng-content></aside>`})
export class SidebarComponent {}
