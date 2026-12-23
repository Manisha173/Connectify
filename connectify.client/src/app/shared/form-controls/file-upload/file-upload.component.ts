import { Component, EventEmitter, Input, Output } from '@angular/core';
@Component({selector:'app-file-upload',standalone:true,template:`
<label class="block cursor-pointer rounded-lg border border-dashed border-[#D9C9FF] p-5 text-center text-[#D9C9FF] hover:border-[#7A5CFF]">{{label}}<input class="sr-only" type="file" [accept]="accept" [multiple]="multiple" (change)="onChange($event)"/></label>
@if(selectedNames.length){<ul class="mt-2 text-xs text-[#6B7280]">@for(name of selectedNames;track name){<li>{{name}}</li>}</ul>}`})
export class FileUploadComponent { @Input() label='Choose file(s)'; @Input() accept=''; @Input() multiple=false; @Output() filesSelected=new EventEmitter<File[]>(); selectedNames:string[]=[]; onChange(e:Event){const el=e.target as HTMLInputElement;const fs=Array.from(el.files??[]);this.selectedNames=fs.map(f=>f.name);this.filesSelected.emit(fs);el.value='';} }
