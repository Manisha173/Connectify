import { Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { LoginComponent } from './src/Auth/login/login.component';

export const routes: Routes = [
    {path:'',component:LoginComponent},
    {
        path:'admin/dashboard',
        loadComponent:()=>
      import('./src/Admin/dashboard/dashboard.component').then((m) => m.DashboardComponent), 
    }
];