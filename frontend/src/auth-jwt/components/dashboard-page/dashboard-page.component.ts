import { Component, inject, OnInit } from '@angular/core';
import { DashboardService } from '../../services/dashboard/dashboard.service';
import { AuthService } from '../../services/auth/auth.service';
import { Router } from '@angular/router';
import { ToastService } from '../../services/toast/toast.service';
import { ToastConfig } from '../../models/types.type';

@Component({
  selector: 'app-dashboard-page',
  standalone: false,
  templateUrl: './dashboard-page.component.html',
  styleUrl: './dashboard-page.component.sass',
})
export class DashboardPageComponent implements OnInit {
  private readonly authService: AuthService = inject(AuthService)
  private readonly toastService: ToastService = inject(ToastService)
  private readonly dashboardService: DashboardService = inject(DashboardService);
  private readonly router: Router = inject(Router)

  public data: any

  async ngOnInit() {
    const { success, data: response } = await this.dashboardService.dashboardData();
    if (!success) {
      await this.toastService.show({
        message: 'Failed to fetch dashboard data',
        status: 'error',
        timeout: 5000
      })
      return
    }
    await this.toastService.show({
        message: 'Success fetching dashboard data',
        status: 'success',
        timeout: 5000
    })
    this.data = response['body'];
  }

  async logout(){
    const { success, data: response } = await this.authService.logout();
    console.log(response.message)
    if (success){
      await this.toastService.show({
        message: 'Logout Success',
        status: 'success',
        timeout: 5000
      })
      this.router.navigate(['auth-jwt']);
      return
    }
    await this.toastService.show({
      message: 'Logout Failed',
      status: 'error',
      timeout: 5000
    }) 
    return
  }
  

}
