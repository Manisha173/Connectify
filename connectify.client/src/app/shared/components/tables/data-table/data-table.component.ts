import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
export interface TableColumn { key:string; label:string; }
@Component({selector:'app-data-table',standalone:true,imports:[CommonModule],template:`
<div class="overflow-x-auto rounded-xl border border-[#D9C9FF]">
<table class="w-full text-left text-sm">
<thead class="border-b border-[#D9C9FF] text-[#D9C9FF]"><tr>@for(col of columns; track col.key){<th class="px-4 py-3 font-semibold">{{col.label}}</th>}<ng-content select="[table-actions-header]"></ng-content></tr></thead>
<tbody>@for(row of rows; track $index){<tr class="border-b border-[#D9C9FF]/40 text-[#F5F0FF] last:border-0 hover:bg-[#7A5CFF]/10">@for(col of columns; track col.key){<td class="px-4 py-3">{{row[col.key]}}</td>}<td class="px-4 py-3"><ng-container *ngTemplateOutlet="actionsTemplate; context:{$implicit:row}"></ng-container></td></tr>} @empty {<tr><td class="px-4 py-8 text-center text-[#6B7280]" [attr.colspan]="columns.length+1">{{emptyText}}</td></tr>}</tbody>
</table>
<ng-template #actionsTemplate let-row><ng-content select="[table-row-actions]"></ng-content></ng-template>
</div>`})
export class DataTableComponent { @Input() columns:TableColumn[]=[]; @Input() rows:Record<string,any>[]=[]; @Input() emptyText='No records found'; @Output() rowSelected=new EventEmitter<Record<string,any>>(); }
