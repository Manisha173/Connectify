import { Component, Input } from '@angular/core';
@Component({selector:'app-common-card',standalone:true,template:`<section class="rounded-xl border border-[#D9C9FF] bg-black p-5" [class]="extraClass"><ng-content></ng-content></section>`})
export class CommonCardComponent { @Input() extraClass=''; }
