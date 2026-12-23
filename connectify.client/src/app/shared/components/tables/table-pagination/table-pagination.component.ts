import { Component, Input, Output, EventEmitter } from '@angular/core';
@Component({selector:'app-table-pagination',standalone:true,template:`
<div class="flex flex-wrap items-center justify-between gap-3 text-sm text-[#D9C9FF]">
 <span>Page {{page}} of {{totalPages}}</span>
 <div class="flex gap-2"><button class="rounded border border-[#D9C9FF] px-3 py-1.5 disabled:opacity-40" [disabled]="page<=1" (click)="change(page-1)">Previous</button><button class="rounded border border-[#D9C9FF] px-3 py-1.5 disabled:opacity-40" [disabled]="page>=totalPages" (click)="change(page+1)">Next</button></div>
</div>`})
export class TablePaginationComponent { @Input() page=1; @Input() totalPages=1; @Output() pageChange=new EventEmitter<number>(); change(p:number){if(p>=1&&p<=this.totalPages)this.pageChange.emit(p);} }
