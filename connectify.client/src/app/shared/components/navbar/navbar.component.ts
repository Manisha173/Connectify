import { Component } from '@angular/core';

@Component({selector:'app-navbar',standalone:true,template:`<nav class="border-b border-[#D9C9FF] bg-black px-6 py-4 text-[#F5F0FF]"><ng-content></ng-content></nav>`})
export class NavbarComponent {}
