import { Directive, ElementRef, Input, Renderer2, OnDestroy } from '@angular/core';
@Directive({selector:'[appTooltip]',standalone:true,host:{'(mouseenter)':'show()','(mouseleave)':'hide()','(focus)':'show()','(blur)':'hide()'}})
export class TooltipDirective implements OnDestroy {
 @Input('appTooltip') text=''; private node?:HTMLElement;
 constructor(private el:ElementRef,private renderer:Renderer2){}
 show(){if(!this.text||this.node)return;this.node=this.renderer.createElement('span');this.renderer.addClass(this.node,'absolute');this.renderer.addClass(this.node,'z-50');this.renderer.addClass(this.node,'-translate-y-full');this.renderer.addClass(this.node,'rounded');this.renderer.addClass(this.node,'border');this.renderer.addClass(this.node,'border-[#D9C9FF]');this.renderer.addClass(this.node,'bg-black');this.renderer.addClass(this.node,'px-2');this.renderer.addClass(this.node,'py-1');this.renderer.addClass(this.node,'text-xs');this.renderer.addClass(this.node,'text-[#F5F0FF]');this.renderer.setProperty(this.node,'textContent',this.text);this.renderer.appendChild(this.el.nativeElement,this.node);}
 hide(){if(this.node){this.renderer.removeChild(this.el.nativeElement,this.node);this.node=undefined;}}
 ngOnDestroy(){this.hide();}
}
