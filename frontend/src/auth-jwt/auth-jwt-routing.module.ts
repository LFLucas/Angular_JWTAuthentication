import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardPageComponent } from './components/dashboard-page/dashboard-page.component';
import { AuthGuard } from './guards/auth/auth.guard';
import { UnauthorizedPageComponent } from './components/unauthorized-page/unauthorized-page.component';
import { AuthPageComponent } from './components/auth-page/auth-page.component';
import { VerifiedPageComponent } from './components/verified-page/verified-page.component';

const routes: Routes = [
  {path: '', component: AuthPageComponent},
  {path: 'unauthorized', component: UnauthorizedPageComponent},
  {path: 'verified', component: VerifiedPageComponent},
  {path: 'auth', canActivate: [AuthGuard], children: [
    {path: '', redirectTo: 'dashboard', pathMatch: 'full'},
    {path: 'dashboard', component: DashboardPageComponent}
  ]}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AuthJwtRoutingModule { }
