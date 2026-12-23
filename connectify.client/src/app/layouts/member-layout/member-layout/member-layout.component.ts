import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from '../../../shared/components/navbar/navbar.component';
import { SidebarComponent } from '../../../shared/components/sidebar/sidebar.component';

@Component({
  selector: 'app-member-layout',
  imports: [RouterOutlet, NavbarComponent, SidebarComponent],
  templateUrl: './member-layout.component.html',
  styleUrl: './member-layout.component.css',
})
export class MemberLayoutComponent {}
