import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from './auth/auth.service';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { DashboardService } from './dashboard/dashboard.service';
import { ToastService } from './toast/toast.service';

@NgModule({
  providers: [
    AuthService,
    DashboardService,
    ToastService,
    provideHttpClient(withInterceptorsFromDi())
  ],
  imports: [
    CommonModule,
  ],
})
export class ServicesModule { }
