import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { App } from './app';
const routes: Routes = [
  {path: '', redirectTo: 'auth-jwt', pathMatch: 'full' /* component: App */},
  {path: 'auth-jwt', loadChildren: () => import('../auth-jwt/auth-jwt.module').then(m => m.AuthJwtModule)}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
