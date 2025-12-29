import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, GuardResult, Router, RouterStateSnapshot } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../../environment';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  private readonly router: Router = inject(Router);
  private readonly httpClient: HttpClient = inject(HttpClient);

  async canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Promise<GuardResult> {
    return await firstValueFrom(this.httpClient.get(environment.API_URL + '/auth/authorize', { withCredentials: true }))
      .then(response => {
        console.log('Authorization successful, access granted.');
        return true
      })
      .catch(error => {
        console.log('Authorization failed, redirecting to login.', error);
        this.router.navigate(['/auth-jwt/unauthorized']);
        return false;
      });
  }
}
