import { Component, Input } from '@angular/core';
import { UserAvatarComponent } from '../../images/user-avatar/user-avatar.component';
@Component({selector:'app-profile-card',standalone:true,imports:[UserAvatarComponent],template:`
<div class="flex items-center gap-4 rounded-xl border border-[#D9C9FF] bg-black p-4">
 <app-user-avatar [src]="imageUrl" [name]="name" size="lg"/>
 <div class="min-w-0"><h3 class="truncate font-semibold text-[#F5F0FF]">{{name}}</h3><p class="truncate text-sm text-[#6B7280]">{{subtitle}}</p><ng-content></ng-content></div>
</div>`})
export class ProfileCardComponent { @Input() name='User'; @Input() subtitle=''; @Input() imageUrl=''; }
