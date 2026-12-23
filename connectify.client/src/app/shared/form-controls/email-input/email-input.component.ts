import { Component, forwardRef, Input } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
@Component({
  selector:'app-email-input', standalone:true,
  providers:[{provide:NG_VALUE_ACCESSOR,useExisting:forwardRef(()=>EmailInputComponent),multi:true}],
  template:`<input class="w-full rounded-lg border border-[#D9C9FF] bg-black px-3 py-2.5 text-[#F5F0FF] outline-none focus:border-[#7A5CFF] disabled:opacity-50" [type]="inputType" [placeholder]="placeholder" [disabled]="disabled" [value]="value" (input)="update($event)" (blur)="onTouched()"/>`
})
export class EmailInputComponent implements ControlValueAccessor {
  @Input() placeholder=''; @Input() inputType='email'; @Input() disabled=false;
  value=''; private onChange:(v:any)=>void=()=>{}; onTouched:()=>void=()=>{};
  writeValue(v:any):void{this.value=v??'';}
  registerOnChange(fn:any):void{this.onChange=fn;}
  registerOnTouched(fn:any):void{this.onTouched=fn;}
  setDisabledState(v:boolean):void{this.disabled=v;}
  update(e:Event){this.value=(e.target as HTMLInputElement).value;this.onChange(this.value);}
}
