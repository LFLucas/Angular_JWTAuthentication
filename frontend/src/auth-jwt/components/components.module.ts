import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoginFormComponent } from './login-form/login-form.component';
import { RegisterFormComponent } from './register-form/register-form.component';
import { AuthPageComponent } from './auth-page/auth-page.component';
import { DashboardPageComponent } from './dashboard-page/dashboard-page.component';
import { ReactiveFormsModule } from '@angular/forms';
import { ServicesModule } from '../services/services.module';
import { UnauthorizedPageComponent } from './unauthorized-page/unauthorized-page.component';
import { ToastMessageComponent } from './toast-message/toast-message.component';
import { VerifiedPageComponent } from './verified-page/verified-page.component';
import { RouterLink } from '@angular/router';

@NgModule({
  declarations: [
    LoginFormComponent,
    RegisterFormComponent,
    AuthPageComponent,
    DashboardPageComponent,
    UnauthorizedPageComponent,
    ToastMessageComponent,
    VerifiedPageComponent,
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ServicesModule,
    RouterLink
  ],
  exports: [
    AuthPageComponent,
    DashboardPageComponent,
    UnauthorizedPageComponent,
    ToastMessageComponent,
    VerifiedPageComponent
  ]
})
export class ComponentsModule { }
