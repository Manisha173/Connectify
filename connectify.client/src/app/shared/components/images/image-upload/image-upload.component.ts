import { Component, EventEmitter, Input, Output } from '@angular/core';
@Component({selector:'app-image-upload',standalone:true,template:`
<label class="block cursor-pointer rounded-xl border border-dashed border-[#D9C9FF] p-5 text-center text-sm text-[#D9C9FF] hover:border-[#7A5CFF]">
 <span>{{label}}</span><input class="sr-only" type="file" accept="image/*" [multiple]="multiple" (change)="onChange($event)"/>
</label>`})
export class ImageUploadComponent { @Input() label='Choose image'; @Input() multiple=false; @Output() filesSelected=new EventEmitter<File[]>(); onChange(e:Event){const input=e.target as HTMLInputElement;const files=Array.from(input.files??[]);this.filesSelected.emit(files);input.value='';} }
