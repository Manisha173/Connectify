import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from '../../../shared/components/navbar/navbar.component';
import { SidebarComponent } from '../../../shared/components/sidebar/sidebar.component';

@Component({
  selector: 'app-community-manager-layout',
  imports: [RouterOutlet, NavbarComponent, SidebarComponent],
  templateUrl: './community-manager-layout.component.html',
  styleUrl: './community-manager-layout.component.css',
})
export class CommunityManagerLayoutComponent {}
