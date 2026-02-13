import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { RegistrationComponent } from './registration/registration.component';
import { RegisterUsersComponent } from './register-users/register-users.component';
import { LoginComponent } from './pages/login/login.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { ManagebooksComponent } from './pages/managebooks/managebooks.component';
import { BooklistsComponent } from './pages/booklists/booklists.component';


const routes: Routes = [
  {path:'home', component : HomeComponent},
  {path:'', component : HomeComponent},
  {path: 'registration', component:RegistrationComponent},
  {path:'register-users',component:RegisterUsersComponent},
  {path:'login',component:LoginComponent},
  {path:'dashboard',component:DashboardComponent},
  {path:'managebooks',component:ManagebooksComponent},
  {path:'booklists',component:BooklistsComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
