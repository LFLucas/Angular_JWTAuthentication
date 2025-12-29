import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environment';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DashboardService {

  private readonly httpClient: HttpClient = inject(HttpClient);

  async dashboardData() {
    return await firstValueFrom(this.httpClient.get(
      environment.API_URL + '/dashboard',
      { observe: 'response', withCredentials: true }
    )).then(response => ({
      success: true,
      data: response
    })).catch(error => ({
      success: false,
      data: error
    }))
  }
}
